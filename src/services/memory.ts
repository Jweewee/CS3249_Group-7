// Browser-Compatible Memory Service with GPT-based Enrichment
// Note: This is a simplified in-browser implementation
// For production, use mem0 on a backend server

import OpenAI from 'openai';
import type { Memory as MemoryType, Message } from '../types';
import { getProfileStorageKey } from './profile';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true,
});

/**
 * Extract keywords, topics, and emotions from messages using GPT
 */
async function enrichConversation(messages: Message[]): Promise<{
  summary: string;
  keywords: string[];
  topics: string[];
  emotions: string[];
  conversationContext: string;
}> {
  try {
    const conversationText = messages
      .map(m => `${m.type === 'user' ? 'User' : 'Goldfish'}: ${m.content}`)
      .join('\n');

    const prompt = `Analyze this conversation exchange and extract:
1. Summary: One sentence capturing what was discussed
2. Keywords: 5-10 semantic keywords (including synonyms and related concepts)
3. Topics: 3-5 main topics or themes
4. Emotions: Any emotions expressed (if applicable)
5. Context: Brief context of what's being discussed

Conversation:
${conversationText}

Return as JSON with keys: summary, keywords (array), topics (array), emotions (array), conversationContext (string)`;

    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You extract semantic meaning from conversations. Return valid JSON only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
      max_tokens: 300,
    });

    const result = JSON.parse(response.choices[0]?.message?.content || '{}');

    return {
      summary: result.summary || '',
      keywords: Array.isArray(result.keywords) ? result.keywords : [],
      topics: Array.isArray(result.topics) ? result.topics : [],
      emotions: Array.isArray(result.emotions) ? result.emotions : [],
      conversationContext: result.conversationContext || '',
    };
  } catch (error) {
    console.error('❌ Error enriching conversation:', error);
    // Return basic fallback
    const userMsg = messages.find(m => m.type === 'user');
    return {
      summary: userMsg?.content.slice(0, 100) || '',
      keywords: [],
      topics: [],
      emotions: [],
      conversationContext: '',
    };
  }
}

/**
 * Extract search keywords from a query using GPT
 */
async function extractSearchKeywords(query: string): Promise<string[]> {
  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'Extract 5-10 semantic search keywords from this query. Include: topics, emotions, entities, related concepts, synonyms. Return ONLY a comma-separated list.',
        },
        {
          role: 'user',
          content: query,
        },
      ],
      temperature: 0.3,
      max_tokens: 50,
    });

    const keywords = response.choices[0]?.message?.content || '';
    return keywords
      .split(',')
      .map(k => k.trim().toLowerCase())
      .filter(k => k.length > 0);
  } catch (error) {
    console.error('❌ Error extracting keywords:', error);
    // Fallback to simple word extraction
    return query.toLowerCase().split(' ').filter(w => w.length > 3);
  }
}

// Simple in-memory storage (for demo purposes)
// In production, this would call a backend API that uses mem0
class BrowserMemoryStore {
  private memories: MemoryType[] = [];
  private profileId: string;
  private storageKey: string;

  constructor(profileId: string) {
    this.profileId = profileId;
    this.storageKey = getProfileStorageKey(profileId, 'memories');
    // Try to load from localStorage
    this.loadFromStorage();
  }

  private loadFromStorage() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      if (stored) {
        this.memories = JSON.parse(stored);
        // Convert date strings back to Date objects
        this.memories = this.memories.map(m => ({
          ...m,
          dateReferenced: new Date(m.dateReferenced),
        }));
      }
    } catch (error) {
      console.error('Error loading memories from storage:', error);
    }
  }

  private saveToStorage() {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(this.memories));
    } catch (error) {
      console.error('Error saving memories to storage:', error);
    }
  }

  add(memory: MemoryType) {
    this.memories.push(memory);
    this.saveToStorage();
  }

  search(queryKeywords: string[]): MemoryType[] {
    // Enhanced keyword-based search using extracted keywords
    const keywords = queryKeywords.map(k => k.toLowerCase());

    return this.memories
      .map(memory => {
        // Score based on keyword matches in content, summary, keywords, topics, emotions
        let score = 0;
        const searchableText = [
          memory.content,
          memory.summary || '',
          ...(memory.keywords || []),
          ...(memory.topics || []),
          ...(memory.emotions || []),
          memory.conversationContext || '',
        ]
          .join(' ')
          .toLowerCase();

        keywords.forEach(keyword => {
          if (searchableText.includes(keyword)) {
            score++;
          }
        });

        return { memory, score };
      })
      .filter(item => item.score > 0)
      .sort((a, b) => {
        // Sort by score first, then by date
        if (b.score !== a.score) return b.score - a.score;
        return b.memory.dateReferenced.getTime() - a.memory.dateReferenced.getTime();
      })
      .slice(0, 3) // Return top 3 most relevant memories
      .map(item => item.memory);
  }

  getAll(): MemoryType[] {
    return [...this.memories].sort(
      (a, b) => b.dateReferenced.getTime() - a.dateReferenced.getTime()
    );
  }

  delete(id: string): boolean {
    const beforeLength = this.memories.length;
    this.memories = this.memories.filter(m => m.id !== id);
    const deleted = this.memories.length < beforeLength;
    if (deleted) {
      this.saveToStorage();
    }
    return deleted;
  }

  deleteAll() {
    this.memories = [];
    this.saveToStorage();
  }
}

// Cache of memory stores per profile
const memoryStoreCache = new Map<string, BrowserMemoryStore>();

/**
 * Get or create a memory store for a profile
 */
function getMemoryStore(profileId: string): BrowserMemoryStore {
  if (!memoryStoreCache.has(profileId)) {
    memoryStoreCache.set(profileId, new BrowserMemoryStore(profileId));
  }
  return memoryStoreCache.get(profileId)!;
}

/**
 * Add conversation messages to memory with GPT enrichment
 * Extracts keywords, topics, emotions, and summary
 */
export async function addToMemory(
  messages: Message[],
  profileId: string
): Promise<void> {
  try {
    const memoryStore = getMemoryStore(profileId);

    // Filter to only meaningful messages
    const meaningfulMessages = messages.filter(
      m => m.content.length > 20
    );

    if (meaningfulMessages.length === 0) return;

    console.log('🔍 Enriching conversation with GPT...');

    // Use GPT to extract semantic meaning
    const enrichment = await enrichConversation(meaningfulMessages);

    // Create enriched memory
    const content = meaningfulMessages
      .map(m => `${m.type === 'user' ? 'Me' : 'Goldfish'}: ${m.content}`)
      .join('\n');

    const memory: MemoryType = {
      id: `mem-${Date.now()}`,
      content,
      dateReferenced: new Date(),
      preview: enrichment.summary || content.slice(0, 50) + '...',
      summary: enrichment.summary,
      keywords: enrichment.keywords,
      topics: enrichment.topics,
      emotions: enrichment.emotions,
      conversationContext: enrichment.conversationContext,
    };

    memoryStore.add(memory);

    console.log('✅ Added enriched memory:', {
      topics: enrichment.topics,
      keywords: enrichment.keywords.slice(0, 5),
      emotions: enrichment.emotions,
    });
  } catch (error) {
    console.error('❌ Error adding to memory:', error);
    throw error;
  }
}

/**
 * Search memories relevant to a query
 * Uses GPT to extract semantic keywords from the query
 */
export async function searchMemories(
  query: string,
  profileId: string
): Promise<MemoryType[]> {
  try {
    const memoryStore = getMemoryStore(profileId);

    console.log('🔍 Extracting keywords from query:', query);

    // Use GPT to extract semantic keywords from the query
    const keywords = await extractSearchKeywords(query);

    console.log('📝 Search keywords:', keywords);

    // Search using enriched keywords
    const results = memoryStore.search(keywords);

    console.log(`✅ Found ${results.length} relevant memories`);

    return results;
  } catch (error) {
    console.error('❌ Error searching memories:', error);
    return [];
  }
}

/**
 * Get all memories for a profile
 */
export async function getAllMemories(profileId: string): Promise<MemoryType[]> {
  try {
    const memoryStore = getMemoryStore(profileId);
    const memories = memoryStore.getAll();
    console.log(`✅ Retrieved ${memories.length} total memories`);
    return memories;
  } catch (error) {
    console.error('❌ Error getting all memories:', error);
    return [];
  }
}

/**
 * Delete a specific memory
 */
export async function deleteMemory(memoryId: string, profileId: string): Promise<boolean> {
  try {
    const memoryStore = getMemoryStore(profileId);
    const deleted = memoryStore.delete(memoryId);
    if (deleted) {
      console.log('✅ Deleted memory:', memoryId);
    }
    return deleted;
  } catch (error) {
    console.error('❌ Error deleting memory:', error);
    return false;
  }
}

/**
 * Delete all memories for a profile
 */
export async function deleteAllMemories(profileId: string): Promise<boolean> {
  try {
    const memoryStore = getMemoryStore(profileId);
    memoryStore.deleteAll();
    console.log('✅ Deleted all memories');
    return true;
  } catch (error) {
    console.error('❌ Error deleting all memories:', error);
    return false;
  }
}
