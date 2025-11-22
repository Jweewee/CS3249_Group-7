// Entry Card Component
// Displays a saved journal entry in list view

import React from 'react';
import { theme } from '../../styles/theme';
import type { SavedEntry } from '../../types';

interface EntryCardProps {
  entry: SavedEntry;
  onClick: () => void;
}

const EntryCard: React.FC<EntryCardProps> = ({ entry, onClick }) => {
  const formatDate = (date: Date) => {
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    
    if (isToday) {
      return `Today, ${date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`;
    }
    
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
    });
  };

  const { summary } = entry;
  const previewText = summary.reflection.length > 100 
    ? summary.reflection.slice(0, 100) + '...' 
    : summary.reflection;

  return (
    <div 
      style={styles.card}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick();
        }
      }}
    >
      {/* Key Phrase */}
      <div style={styles.keyPhrase}>
        <span style={styles.emoji}>{summary.keyPhrase.emoji}</span>
        <span style={styles.keyPhraseText}>{summary.keyPhrase.text}</span>
      </div>

      {/* Preview */}
      <p style={styles.preview}>{previewText}</p>

      {/* Footer */}
      <div style={styles.footer}>
        <span style={styles.date}>{formatDate(entry.createdAt)}</span>
        {summary.topics.length > 0 && (
          <>
            <span style={styles.dot}>•</span>
            <span style={styles.topicsCount}>
              {summary.topics.length} {summary.topics.length === 1 ? 'topic' : 'topics'}
            </span>
          </>
        )}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  card: {
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.md,
    border: `1px solid ${theme.colors.border.default}`,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
    boxShadow: theme.shadows.sm,
  },
  keyPhrase: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  emoji: {
    fontSize: '24px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '4px',
    flexShrink: 0,
  },
  keyPhraseText: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  preview: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.loose,
    margin: `0 0 ${theme.spacing.sm} 0`,
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
    fontSize: theme.typography.fontSize.caption,
    color: theme.colors.text.tertiary,
  },
  date: {
    fontWeight: theme.typography.fontWeight.medium,
  },
  dot: {
    fontSize: '8px',
  },
  topicsCount: {},
};

export default EntryCard;

