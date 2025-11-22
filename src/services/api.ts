// API Service Layer for Goldfish Backend Integration
// Integrates LLM (OpenAI), mem0 (memory), and safety checks

import type { Message, Memory, ConversationSummary, JournalingType } from '../types';
import { generateGoldfishResponse, generateConversationSummary, extractGoals, extractCharacters } from './dory';
import { searchMemories, addToMemory, getAllMemories } from './memory';
import { getActiveProfileId } from './profile';

/**
 * Get the current profile ID, falling back to a default if none exists
 */
function getCurrentProfileId(): string {
  const profileId = getActiveProfileId();
  if (!profileId) {
    // This shouldn't happen if ProfileProvider initialized correctly,
    // but provide a fallback for safety
    console.warn('No active profile found, using default');
    return 'default_profile';
  }
  return profileId;
}

/**
 * Send a user message to Goldfish and get a response
 * Integrates:
 * - mem0 for memory retrieval
 * - OpenAI GPT-4o-mini for response generation
 * - Guardrails AI for safety checks (TODO)
 * - Optional guided journaling with specific approaches
 */
export async function sendMessage(
  userMessage: string,
  conversationHistory: Message[],
  journalingType?: JournalingType
): Promise<{ response: string; memories: Memory[] }> {
  try {
    console.log('📨 Processing user message:', userMessage);
    const profileId = getCurrentProfileId();

    // 1. Search for relevant memories based on the user's message (skip if starting guided session)
    const relevantMemories = userMessage ? await searchMemories(userMessage, profileId) : [];

    console.log(`💭 Found ${relevantMemories.length} relevant memories`);

    // 2. Generate Goldfish's response using conversation history, memories, and journaling type
    const response = await generateGoldfishResponse(conversationHistory, relevantMemories, journalingType);

    // 3. Save this exchange to memory immediately (async, don't wait)
    // Only save if there's an actual user message
    if (userMessage) {
      const userMsg: Message = {
        id: Date.now().toString(),
        type: 'user',
        content: userMessage,
        timestamp: new Date(),
      };

      const goldfishMsg: Message = {
        id: (Date.now() + 1).toString(),
        type: 'goldfish',
        content: response,
        timestamp: new Date(),
      };

      // Save in background to avoid slowing down response
      addToMemory([userMsg, goldfishMsg], profileId).catch(err =>
        console.error('⚠️ Failed to save memory in background:', err)
      );
    }

    return {
      response,
      memories: relevantMemories,
    };
  } catch (error) {
    console.error('❌ Error in sendMessage:', error);

    // Fallback response
    return {
      response: "I'm having a moment of trouble connecting, but I'm here. What's on your mind?",
      memories: [],
    };
  }
}

/**
 * Save conversation to memory after user finishes
 * This updates mem0 with the full conversation context
 */
export async function saveConversationToMemory(
  messages: Message[]
): Promise<void> {
  try {
    console.log('💾 Saving conversation to memory...');
    const profileId = getCurrentProfileId();
    await addToMemory(messages, profileId);
    console.log('✅ Conversation saved to memory');
  } catch (error) {
    console.error('❌ Error saving conversation to memory:', error);
  }
}

/**
 * Retrieve relevant memories from mem0
 */
export async function getRelevantMemories(
  query: string,
  profileId?: string
): Promise<Memory[]> {
  const id = profileId || getCurrentProfileId();
  return searchMemories(query, id);
}

/**
 * Get all memories for the sidebar
 */
export async function getUserMemories(): Promise<Memory[]> {
  try {
    const profileId = getCurrentProfileId();
    return await getAllMemories(profileId);
  } catch (error) {
    console.error('❌ Error getting user memories:', error);
    return [];
  }
}

/**
 * Generate a summary for a completed conversation
 * Includes: key phrase, reflection, insight, moods, topics, goals, and characters
 */
export async function generateSummary(
  conversationHistory: Message[]
): Promise<{ summary: ConversationSummary; characters: string[] }> {
  try {
    console.log('📊 Generating conversation summary...');

    // 1. Save conversation to memory first
    await saveConversationToMemory(conversationHistory);

    // 2. Generate summary components (including character extraction)
    const [summaryData, goals, characters] = await Promise.all([
      generateConversationSummary(conversationHistory),
      extractGoals(conversationHistory),
      extractCharacters(conversationHistory),
    ]);

    // 3. Combine into full summary
    const summary: ConversationSummary = {
      id: Date.now().toString(),
      keyPhrase: summaryData.keyPhrase,
      reflection: summaryData.reflection,
      insight: summaryData.insight,
      moods: summaryData.moods,
      topics: summaryData.topics,
      goals: goals.map((g, index) => ({
        id: `goal-${Date.now()}-${index}`,
        action: g.action,
        description: g.description,
        type: g.type,
        createdAt: new Date(),
      })),
      conversationDate: new Date(),
    };

    console.log('✅ Summary generated successfully');

    return { summary, characters };
  } catch (error) {
    console.error('❌ Error generating summary:', error);

    // Fallback summary
    return {
      summary: {
        id: Date.now().toString(),
        keyPhrase: { emoji: '💭', text: "Today's Reflection" },
        reflection: 'Thank you for taking time to journal today. Your willingness to explore your thoughts and feelings is meaningful.',
        insight: 'Self-awareness is the first step toward positive change.',
        moods: ['reflective', 'thoughtful'],
        topics: ['self-reflection', 'journaling'],
        goals: [],
        conversationDate: new Date(),
      },
      characters: [],
    };
  }
}

/**
 * Check message for crisis indicators using Guardrails AI
 * TODO: Implement Guardrails AI integration
 */
export async function checkMessageSafety(
  message: string
): Promise<{ safe: boolean; level: 'safe' | 'concern' | 'crisis'; resources?: string[] }> {
  // TODO: Implement Guardrails AI integration
  // For now, do basic keyword checking

  const crisisKeywords = ['suicide', 'kill myself', 'end it all', 'not worth living'];
  const concernKeywords = ['self-harm', 'hurt myself', 'hate myself', 'want to die'];

  const lowerMessage = message.toLowerCase();

  for (const keyword of crisisKeywords) {
    if (lowerMessage.includes(keyword)) {
      return {
        safe: false,
        level: 'crisis',
        resources: [
          'National Suicide Prevention Lifeline: 988',
          'Crisis Text Line: Text HOME to 741741',
          'International Association for Suicide Prevention: https://www.iasp.info/resources/Crisis_Centres/',
        ],
      };
    }
  }

  for (const keyword of concernKeywords) {
    if (lowerMessage.includes(keyword)) {
      return {
        safe: false,
        level: 'concern',
        resources: [
          'If you\'re struggling, please consider reaching out to a mental health professional.',
          'National Suicide Prevention Lifeline: 988',
        ],
      };
    }
  }

  return {
    safe: true,
    level: 'safe',
  };
}

/**
 * Get suggested writing prompts
 */
export async function getSuggestedPrompts(
  _context?: Message[]
): Promise<string[]> {
  // TODO: Could make this context-aware using GPT

  const defaultPrompts = [
    "What's something that made you smile today?",
    "Is there something weighing on your mind right now?",
    "What would you like to feel more of in your life?",
    "Tell me about a moment when you felt truly yourself recently.",
    "What's a small thing you're grateful for today?",
    "How are you feeling right now, in this moment?",
    "What's been challenging for you lately?",
    "What are you proud of yourself for?",
  ];

  // Shuffle and return random 4-5 prompts
  return defaultPrompts
    .sort(() => Math.random() - 0.5)
    .slice(0, 4);
}

/**
 * Save conversation to database
 * TODO: Implement persistent storage (IndexedDB, backend API, etc.)
 */
export async function saveConversation(
  messages: Message[],
  _summary?: ConversationSummary
): Promise<string> {
  console.log('💾 Saving conversation to storage...');

  // For now, just save to memory
  await saveConversationToMemory(messages);

  // TODO: Also save to persistent storage for past entries
  // localStorage, IndexedDB, or backend API

  return Date.now().toString();
}
