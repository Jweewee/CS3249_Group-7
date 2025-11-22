// Emotional Landscape Component
// Bar chart visualization of emotions using emojis

import React from 'react';
import { theme } from '../../styles/theme';
import type { EmotionalData } from '../../services/insights';

interface EmotionalLandscapeProps {
  emotions: EmotionalData[];
}

const EmotionalLandscape: React.FC<EmotionalLandscapeProps> = ({ emotions }) => {
  if (emotions.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p style={styles.emptyText}>No emotions recorded yet</p>
      </div>
    );
  }

  // Get max count for scaling bars
  const maxCount = Math.max(...emotions.map(e => e.count));
  
  // Show top 6 emotions
  const topEmotions = emotions.slice(0, 6);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Emotional Landscape</h2>
      
      {/* Emotion tags */}
      <div style={styles.emotionTags}>
        {topEmotions.map((emotion, index) => (
          <span key={index} style={styles.emotionTag}>
            {emotion.emotion.charAt(0).toUpperCase() + emotion.emotion.slice(1)}
          </span>
        ))}
      </div>

      {/* Bar chart */}
      <div style={styles.chartContainer}>
        {topEmotions.map((emotion, index) => {
          const barHeight = (emotion.count / maxCount) * 100;
          
          return (
            <div key={index} style={styles.barContainer}>
              <div 
                style={{
                  ...styles.bar,
                  height: `${barHeight}%`,
                }}
              />
              <div style={styles.emoji}>{emotion.emoji}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    border: `1px solid ${theme.colors.border.default}`,
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: `0 0 ${theme.spacing.md} 0`,
  },
  emotionTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
    marginBottom: theme.spacing.md,
  },
  emotionTag: {
    fontSize: theme.typography.fontSize.caption,
    color: theme.colors.text.secondary,
    backgroundColor: theme.colors.background.secondary,
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    borderRadius: theme.borderRadius.full,
    border: `1px solid ${theme.colors.border.light}`,
  },
  chartContainer: {
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    height: '180px',
    gap: theme.spacing.xs,
    paddingTop: theme.spacing.md,
  },
  barContainer: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: '100%',
    gap: theme.spacing.xs,
  },
  bar: {
    width: '100%',
    minHeight: '20px',
    backgroundColor: theme.colors.primary.softTerracotta,
    borderRadius: `${theme.borderRadius.sm} ${theme.borderRadius.sm} 0 0`,
    transition: 'height 0.3s ease',
  },
  emoji: {
    fontSize: '28px',
    lineHeight: 1,
  },
  emptyState: {
    padding: theme.spacing.xl,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.tertiary,
    margin: 0,
  },
};

export default EmotionalLandscape;


