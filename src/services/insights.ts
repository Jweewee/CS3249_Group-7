// Insights Aggregation Service
// Analyzes all saved entries to generate cumulative insights

import { getAllEntries } from './entries';

export interface EmotionalData {
  emotion: string;
  emoji: string;
  count: number;
}

export interface ThemeData {
  theme: string;
  count: number;
}

export interface CharacterData {
  name: string;
  count: number;
}

export interface InsightsData {
  emotions: EmotionalData[];
  themes: ThemeData[];
  characters: CharacterData[];
  totalEntries: number;
}

// Map common mood words to emojis
const EMOTION_EMOJI_MAP: { [key: string]: string } = {
  // Positive emotions
  'happy': '😊',
  'joyful': '😊',
  'grateful': '🥰',
  'thankful': '🥰',
  'hopeful': '😌',
  'optimistic': '😌',
  'excited': '😃',
  'blessed': '😇',
  'content': '😊',
  'peaceful': '😌',
  'proud': '😊',
  'confident': '😊',
  
  // Neutral/Reflective emotions
  'thoughtful': '🤔',
  'reflective': '🤔',
  'curious': '🤔',
  'contemplative': '🤔',
  'pensive': '🤔',
  'puzzled': '😕',
  'uncertain': '😕',
  
  // Negative emotions
  'anxious': '😰',
  'worried': '😰',
  'stressed': '😰',
  'overwhelmed': '😰',
  'sad': '😢',
  'disappointed': '😢',
  'frustrated': '😤',
  'angry': '😠',
  'tired': '😴',
  'exhausted': '😴',
};

/**
 * Get emoji for an emotion
 */
function getEmotionEmoji(emotion: string): string {
  const normalized = emotion.toLowerCase();
  return EMOTION_EMOJI_MAP[normalized] || '😐';
}

/**
 * Aggregate insights from all saved entries for a profile
 */
export function aggregateInsights(profileId: string): InsightsData {
  const entries = getAllEntries(profileId);
  
  // Aggregate emotions
  const emotionCounts: { [key: string]: number } = {};
  
  // Aggregate themes/topics
  const themeCounts: { [key: string]: number } = {};
  
  // Aggregate characters (will be populated from entry metadata)
  const characterCounts: { [key: string]: number } = {};
  
  entries.forEach(entry => {
    // Count moods/emotions
    entry.summary.moods.forEach(mood => {
      const normalized = mood.toLowerCase();
      emotionCounts[normalized] = (emotionCounts[normalized] || 0) + 1;
    });
    
    // Count topics
    entry.summary.topics.forEach(topic => {
      themeCounts[topic] = (themeCounts[topic] || 0) + 1;
    });
    
    // Count characters if they exist in metadata
    if ((entry as any).characters) {
      (entry as any).characters.forEach((name: string) => {
        characterCounts[name] = (characterCounts[name] || 0) + 1;
      });
    }
  });
  
  // Convert to arrays and sort by count
  const emotions: EmotionalData[] = Object.entries(emotionCounts)
    .map(([emotion, count]) => ({
      emotion,
      emoji: getEmotionEmoji(emotion),
      count,
    }))
    .sort((a, b) => b.count - a.count);
  
  const themes: ThemeData[] = Object.entries(themeCounts)
    .map(([theme, count]) => ({ theme, count }))
    .sort((a, b) => b.count - a.count);
  
  const characters: CharacterData[] = Object.entries(characterCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
  
  return {
    emotions,
    themes,
    characters,
    totalEntries: entries.length,
  };
}


