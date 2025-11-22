// Key Themes Component
// Displays topics discussed across journal entries

import React from 'react';
import { theme } from '../../styles/theme';
import type { ThemeData } from '../../services/insights';

interface KeyThemesProps {
  themes: ThemeData[];
}

const KeyThemes: React.FC<KeyThemesProps> = ({ themes }) => {
  if (themes.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p style={styles.emptyText}>No themes recorded yet</p>
      </div>
    );
  }

  // Group themes into a main theme and subtopics
  const mainTheme = themes[0];
  const subTopics = themes.slice(1, 6); // Show top 5 subtopics

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Key Themes</h2>
      
      <div style={styles.mainTheme}>
        {mainTheme.theme.charAt(0).toUpperCase() + mainTheme.theme.slice(1)}
      </div>

      {subTopics.length > 0 && (
        <div style={styles.subTopics}>
          {subTopics.map((theme, index) => (
            <span key={index} style={styles.subTopic}>
              {theme.theme.charAt(0).toUpperCase() + theme.theme.slice(1)}
            </span>
          ))}
        </div>
      )}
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
  mainTheme: {
    fontSize: theme.typography.fontSize.h2,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.md,
    textTransform: 'capitalize',
  },
  subTopics: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  subTopic: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    backgroundColor: theme.colors.background.secondary,
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    borderRadius: theme.borderRadius.full,
    border: `1px solid ${theme.colors.border.light}`,
    textTransform: 'capitalize',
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

export default KeyThemes;


