import React, { useState, useEffect } from 'react';
import { theme } from '../styles/theme';
import { useProfile } from '../contexts/ProfileContext';
import { aggregateInsights, type InsightsData } from '../services/insights';
import EmotionalLandscape from '../components/insights/EmotionalLandscape';
import KeyThemes from '../components/insights/KeyThemes';
import CastOfCharacters from '../components/insights/CastOfCharacters';

const InsightsScreen: React.FC = () => {
  const { currentProfile } = useProfile();
  const [insights, setInsights] = useState<InsightsData | null>(null);

  useEffect(() => {
    if (currentProfile) {
      loadInsights();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentProfile]);

  const loadInsights = () => {
    if (!currentProfile) return;
    const data = aggregateInsights(currentProfile.id);
    setInsights(data);
  };

  const hasData = insights && insights.totalEntries > 0;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Insights</h1>
      </header>

      <div style={styles.content}>
        {!hasData ? (
          <div style={styles.emptyState}>
            <span style={styles.icon}>💡</span>
            <p style={styles.emptyText}>Your insights will appear here</p>
            <p style={styles.emptySubtitle}>
              Track patterns in your emotions, themes, and the people in your life
            </p>
          </div>
        ) : (
          <div style={styles.insightsContainer}>
            <EmotionalLandscape emotions={insights.emotions} />
            <KeyThemes themes={insights.themes} />
            <CastOfCharacters characters={insights.characters} />
          </div>
        )}
      </div>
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
  },
  header: {
    height: theme.dimensions.header.height,
    padding: `0 ${theme.spacing.md}`,
    display: 'flex',
    alignItems: 'center',
    borderBottom: `1px solid ${theme.colors.border.default}`,
  },
  title: {
    fontSize: theme.typography.fontSize.h2,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: 0,
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.md,
    textAlign: 'center',
    height: '100%',
    padding: theme.spacing.xl,
  },
  icon: {
    fontSize: '64px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '20px',
  },
  emptyText: {
    fontSize: theme.typography.fontSize.body,
    color: theme.colors.text.secondary,
    margin: 0,
  },
  emptySubtitle: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.tertiary,
    margin: 0,
  },
  insightsContainer: {
    paddingBottom: theme.spacing.xl,
  },
};

export default InsightsScreen;
