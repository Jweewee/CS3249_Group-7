// Journal Entries Storage Service
// Handles saving and retrieving completed journal entries per profile

import type { SavedEntry, Message, ConversationSummary } from '../types';
import { getProfileStorageKey } from './profile';

/**
 * Get all entries for a profile
 */
export function getAllEntries(profileId: string): SavedEntry[] {
  try {
    const storageKey = getProfileStorageKey(profileId, 'conversations');
    const stored = localStorage.getItem(storageKey);
    
    if (stored) {
      const entries = JSON.parse(stored);
      // Convert date strings back to Date objects
      return entries.map((entry: SavedEntry) => ({
        ...entry,
        createdAt: new Date(entry.createdAt),
        updatedAt: new Date(entry.updatedAt),
        summary: {
          ...entry.summary,
          conversationDate: new Date(entry.summary.conversationDate),
          goals: entry.summary.goals.map(g => ({
            ...g,
            createdAt: new Date(g.createdAt),
          })),
        },
        messages: entry.messages.map(m => ({
          ...m,
          timestamp: new Date(m.timestamp),
          memoryReferences: m.memoryReferences?.map(ref => ({
            ...ref,
            dateReferenced: new Date(ref.dateReferenced),
          })),
        })),
      }));
    }
  } catch (error) {
    console.error('Error loading entries from storage:', error);
  }
  return [];
}

/**
 * Save entries to storage
 */
function saveEntries(entries: SavedEntry[], profileId: string): void {
  try {
    const storageKey = getProfileStorageKey(profileId, 'conversations');
    localStorage.setItem(storageKey, JSON.stringify(entries));
  } catch (error) {
    console.error('Error saving entries to storage:', error);
  }
}

/**
 * Save a new entry
 */
export function saveEntry(
  messages: Message[],
  summary: ConversationSummary,
  profileId: string,
  characters?: string[]
): SavedEntry {
  const entries = getAllEntries(profileId);
  
  const newEntry: SavedEntry = {
    id: `entry_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    profileId,
    messages,
    summary,
    characters,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  entries.unshift(newEntry); // Add to beginning (newest first)
  saveEntries(entries, profileId);

  console.log('✅ Saved entry:', newEntry.id);
  return newEntry;
}

/**
 * Get a single entry by ID
 */
export function getEntry(entryId: string, profileId: string): SavedEntry | null {
  const entries = getAllEntries(profileId);
  return entries.find(e => e.id === entryId) || null;
}

/**
 * Update an existing entry
 */
export function updateEntry(
  entryId: string,
  updates: Partial<Pick<SavedEntry, 'messages' | 'summary'>>,
  profileId: string
): SavedEntry | null {
  const entries = getAllEntries(profileId);
  const index = entries.findIndex(e => e.id === entryId);

  if (index === -1) {
    console.error('Entry not found:', entryId);
    return null;
  }

  entries[index] = {
    ...entries[index],
    ...updates,
    updatedAt: new Date(),
  };

  saveEntries(entries, profileId);
  console.log('✅ Updated entry:', entryId);
  return entries[index];
}

/**
 * Delete an entry
 */
export function deleteEntry(entryId: string, profileId: string): boolean {
  const entries = getAllEntries(profileId);
  const filtered = entries.filter(e => e.id !== entryId);

  if (filtered.length === entries.length) {
    console.error('Entry not found for deletion:', entryId);
    return false;
  }

  saveEntries(filtered, profileId);
  console.log('✅ Deleted entry:', entryId);
  return true;
}

/**
 * Get entries grouped by date range
 */
export function getEntriesGroupedByDate(profileId: string): {
  today: SavedEntry[];
  thisWeek: SavedEntry[];
  thisMonth: SavedEntry[];
  older: SavedEntry[];
} {
  const entries = getAllEntries(profileId);
  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const weekStart = new Date(todayStart.getTime() - 7 * 24 * 60 * 60 * 1000);
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

  return {
    today: entries.filter(e => e.createdAt >= todayStart),
    thisWeek: entries.filter(e => e.createdAt >= weekStart && e.createdAt < todayStart),
    thisMonth: entries.filter(e => e.createdAt >= monthStart && e.createdAt < weekStart),
    older: entries.filter(e => e.createdAt < monthStart),
  };
}

/**
 * Search entries by text
 */
export function searchEntries(query: string, profileId: string): SavedEntry[] {
  const entries = getAllEntries(profileId);
  const lowerQuery = query.toLowerCase();

  return entries.filter(entry => {
    // Search in key phrase, reflection, insight, topics, moods
    const searchableText = [
      entry.summary.keyPhrase.text,
      entry.summary.reflection,
      entry.summary.insight,
      ...entry.summary.topics,
      ...entry.summary.moods,
    ].join(' ').toLowerCase();

    return searchableText.includes(lowerQuery);
  });
}

