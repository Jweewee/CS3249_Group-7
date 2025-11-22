// Type definitions for Goldfish App

export interface Message {
  id: string;
  type: 'user' | 'goldfish';
  content: string;
  timestamp: Date;
  memoryReferences?: Memory[];
}

export interface Memory {
  id: string;
  content: string;
  dateReferenced: Date;
  preview?: string;
  // Enhanced fields for better search
  summary?: string;           // GPT-generated summary
  keywords?: string[];        // Extracted keywords
  topics?: string[];          // Main topics
  emotions?: string[];        // Emotions expressed
  conversationContext?: string; // What was being discussed
}

export interface Goal {
  id: string;
  action: string;
  description: string;
  type: 'immediate' | 'recurring' | 'communication' | 'meta';
  createdAt: Date;
  completed?: boolean;
}

export interface ConversationSummary {
  id: string;
  keyPhrase: {
    emoji: string;
    text: string;
  };
  reflection: string;
  insight: string;
  moods: string[];
  topics: string[];
  goals: Goal[];
  conversationDate: Date;
}

export interface Conversation {
  id: string;
  messages: Message[];
  startedAt: Date;
  summary?: ConversationSummary;
}

export interface SuggestPrompt {
  id: string;
  text: string;
  category?: string;
}

export interface Profile {
  id: string;
  name: string;
  avatar?: string;
  createdAt: Date;
}

export interface SavedEntry {
  id: string;
  profileId: string;
  messages: Message[];
  summary: ConversationSummary;
  characters?: string[]; // Names of people mentioned
  createdAt: Date;
  updatedAt: Date;
}

export type JournalingType = 'positive-psychology' | 'nervous-system' | null;

export type Tab = 'journal' | 'insights' | 'goals' | 'past';

export interface AppState {
  currentTab: Tab;
  activeConversation: Conversation | null;
  memories: Memory[];
  isMemorySidebarOpen: boolean;
  isSuggestModalOpen: boolean;
  inputValue: string;
  isLoading: boolean;
}
