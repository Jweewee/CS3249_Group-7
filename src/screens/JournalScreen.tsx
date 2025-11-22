import React, { useState, useEffect } from 'react';
import { theme } from '../styles/theme';
import Header from '../components/layout/Header';
import MemorySidebar from '../components/layout/MemorySidebar';
import ConversationArea from '../components/journal/ConversationArea';
import InputArea from '../components/journal/InputArea';
import SuggestModal from '../components/journal/SuggestModal';
import ProfileManager from '../components/profile/ProfileManager';
import { useProfile } from '../contexts/ProfileContext';
import type { Message, Memory, SuggestPrompt, ConversationSummary, JournalingType } from '../types';
import { sendMessage, getUserMemories, getSuggestedPrompts, generateSummary } from '../services/api';
import { saveEntry } from '../services/entries';

interface JournalScreenProps {
  onFinishEntry: (summary: ConversationSummary) => Promise<void>;
}

const JournalScreen: React.FC<JournalScreenProps> = ({ onFinishEntry }) => {
  const { currentProfile } = useProfile();
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isMemorySidebarOpen, setIsMemorySidebarOpen] = useState(false);
  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false);
  const [isProfileManagerOpen, setIsProfileManagerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [prompts, setPrompts] = useState<SuggestPrompt[]>([]);
  const [activeJournalingType, setActiveJournalingType] = useState<JournalingType>(null);

  // Load memories when sidebar opens
  useEffect(() => {
    if (isMemorySidebarOpen) {
      loadMemories();
    }
  }, [isMemorySidebarOpen]);

  // Load prompts when suggest modal opens
  useEffect(() => {
    if (isSuggestModalOpen) {
      loadPrompts();
    }
  }, [isSuggestModalOpen]);

  const loadMemories = async () => {
    try {
      const userMemories = await getUserMemories();
      setMemories(userMemories);
    } catch (error) {
      console.error('Error loading memories:', error);
    }
  };

  const loadPrompts = async () => {
    try {
      const suggestedPrompts = await getSuggestedPrompts(messages);
      const formattedPrompts: SuggestPrompt[] = suggestedPrompts.map((text, index) => ({
        id: `prompt-${index}`,
        text,
      }));
      setPrompts(formattedPrompts);
    } catch (error) {
      console.error('Error loading prompts:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);

    try {
      // Call real API with OpenAI and mem0, passing journaling type
      const result = await sendMessage(userMessage.content, updatedMessages, activeJournalingType);

      // Create Goldfish's response message
      const goldfishResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'goldfish',
        content: result.response,
        timestamp: new Date(),
        memoryReferences: result.memories.length > 0 ? result.memories : undefined,
      };

      setMessages((prev) => [...prev, goldfishResponse]);
    } catch (error) {
      console.error('Error sending message:', error);

      // Fallback response on error
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'goldfish',
        content: "I'm having a moment of trouble connecting, but I'm here. What's on your mind?",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, errorResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectPrompt = (promptText: string) => {
    setInputValue(promptText);
  };

  const handleSelectJournalingType = async (type: JournalingType) => {
    setActiveJournalingType(type);
    setIsLoading(true);

    try {
      // Trigger the first AI message to start the guided session
      const result = await sendMessage('', [], type);

      // Create Goldfish's initial guidance message
      const goldfishResponse: Message = {
        id: Date.now().toString(),
        type: 'goldfish',
        content: result.response,
        timestamp: new Date(),
      };

      setMessages([goldfishResponse]);
    } catch (error) {
      console.error('Error starting guided journaling:', error);
      
      // Fallback message
      const fallbackResponse: Message = {
        id: Date.now().toString(),
        type: 'goldfish',
        content: "I'm ready to guide you. What's on your mind today?",
        timestamp: new Date(),
      };

      setMessages([fallbackResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFinishEntry = async () => {
    if (messages.length === 0 || !currentProfile) return;

    try {
      setIsLoading(true);
      console.log('📊 Generating summary for', messages.length, 'messages...');

      const { summary, characters } = await generateSummary(messages);
      
      // Save entry to profile storage with characters
      saveEntry(messages, summary, currentProfile.id, characters);
      console.log('✅ Entry saved to profile:', currentProfile.name);
      
      await onFinishEntry(summary);

      // Clear messages and reset journaling type for next entry
      setMessages([]);
      setActiveJournalingType(null);
    } catch (error) {
      console.error('Error finishing entry:', error);
      alert('There was an error generating your summary. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentDate = () => {
    const now = new Date();
    return now.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    }).toUpperCase();
  };

  return (
    <div style={styles.container}>
      <Header
        onMenuClick={() => setIsMemorySidebarOpen(true)}
        onProfileManage={() => setIsProfileManagerOpen(true)}
      />

      <div style={styles.dateBar}>
        <span style={styles.dateText}>{getCurrentDate()}</span>
      </div>

      <ConversationArea messages={messages} isLoading={isLoading} />

      <InputArea
        value={inputValue}
        onChange={setInputValue}
        onSend={handleSendMessage}
        onSuggest={() => setIsSuggestModalOpen(true)}
        onFinish={handleFinishEntry}
        disabled={isLoading}
        hasMessages={messages.length > 0}
      />

      <MemorySidebar
        isOpen={isMemorySidebarOpen}
        memories={memories}
        onClose={() => setIsMemorySidebarOpen(false)}
      />

      <SuggestModal
        isOpen={isSuggestModalOpen}
        prompts={prompts}
        onSelectPrompt={handleSelectPrompt}
        onSelectJournalingType={handleSelectJournalingType}
        onClose={() => setIsSuggestModalOpen(false)}
      />

      <ProfileManager
        isOpen={isProfileManagerOpen}
        onClose={() => setIsProfileManagerOpen(false)}
      />
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100%',
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.colors.background.primary,
    position: 'relative',
  },
  dateBar: {
    height: theme.dimensions.dateBar.height,
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: theme.dimensions.header.height,
    backgroundColor: theme.colors.background.primary,
    zIndex: 50,
  },
  dateText: {
    fontSize: theme.typography.fontSize.caption,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.secondary,
    letterSpacing: '0.5px',
  },
};

export default JournalScreen;
