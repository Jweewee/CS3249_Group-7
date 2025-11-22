// Entry Detail View Component
// Displays full details of a saved journal entry

import React from 'react';
import { theme } from '../../styles/theme';
import MessageBubble from '../journal/MessageBubble';
import type { SavedEntry } from '../../types';

interface EntryDetailViewProps {
  entry: SavedEntry;
  onBack: () => void;
}

const EntryDetailView: React.FC<EntryDetailViewProps> = ({ entry, onBack }) => {
  const { messages, summary } = entry;

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    });
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <button style={styles.backButton} onClick={onBack}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
        <div style={styles.headerInfo}>
          <h1 style={styles.title}>{summary.keyPhrase.text}</h1>
          <p style={styles.date}>
            {formatDate(entry.createdAt)} • {formatTime(entry.createdAt)}
          </p>
        </div>
      </header>

      {/* Content */}
      <div style={styles.content}>
        {/* Messages Section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Conversation</h2>
          <div style={styles.messagesContainer}>
            {messages.map((message) => (
              <MessageBubble key={message.id} message={message} />
            ))}
          </div>
        </section>

        {/* Summary Section */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Insights</h2>
          
          {/* Key Phrase */}
          <div style={styles.summaryCard}>
            <div style={styles.keyPhrase}>
              <span style={styles.emoji}>{summary.keyPhrase.emoji}</span>
              <span style={styles.keyPhraseText}>{summary.keyPhrase.text}</span>
            </div>
          </div>

          {/* Reflection */}
          <div style={styles.summaryCard}>
            <h3 style={styles.summaryCardTitle}>Reflection</h3>
            <p style={styles.summaryCardContent}>{summary.reflection}</p>
          </div>

          {/* Insight */}
          <div style={styles.summaryCard}>
            <h3 style={styles.summaryCardTitle}>Insight</h3>
            <p style={styles.summaryCardContent}>{summary.insight}</p>
          </div>

          {/* Moods */}
          {summary.moods && summary.moods.length > 0 && (
            <div style={styles.summaryCard}>
              <h3 style={styles.summaryCardTitle}>Moods</h3>
              <div style={styles.tags}>
                {summary.moods.map((mood, index) => (
                  <span key={index} style={styles.tag}>
                    {mood}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Topics */}
          {summary.topics && summary.topics.length > 0 && (
            <div style={styles.summaryCard}>
              <h3 style={styles.summaryCardTitle}>Topics</h3>
              <div style={styles.tags}>
                {summary.topics.map((topic, index) => (
                  <span key={index} style={styles.tag}>
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Goals */}
          {summary.goals && summary.goals.length > 0 && (
            <div style={styles.summaryCard}>
              <h3 style={styles.summaryCardTitle}>Goals</h3>
              <div style={styles.goalsList}>
                {summary.goals.map((goal) => (
                  <div key={goal.id} style={styles.goalItem}>
                    <div style={styles.goalHeader}>
                      <span style={styles.goalAction}>{goal.action}</span>
                      <span style={styles.goalType}>{goal.type}</span>
                    </div>
                    {goal.description && (
                      <p style={styles.goalDescription}>{goal.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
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
    padding: theme.spacing.md,
    borderBottom: `1px solid ${theme.colors.border.default}`,
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.background.white,
  },
  backButton: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: theme.borderRadius.sm,
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    color: theme.colors.text.secondary,
    cursor: 'pointer',
    flexShrink: 0,
    padding: 0,
  },
  headerInfo: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: theme.typography.fontSize.h2,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: `0 0 ${theme.spacing.xs} 0`,
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  date: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.tertiary,
    margin: 0,
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: `0 0 ${theme.spacing.md} 0`,
  },
  messagesContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  },
  summaryCard: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    border: `1px solid ${theme.colors.border.default}`,
  },
  summaryCardTitle: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.secondary,
    margin: `0 0 ${theme.spacing.sm} 0`,
  },
  summaryCardContent: {
    fontSize: theme.typography.fontSize.body,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.loose,
    margin: 0,
  },
  keyPhrase: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  emoji: {
    fontSize: '32px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '48px',
    height: '48px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '6px',
    flexShrink: 0,
  },
  keyPhraseText: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  },
  tags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.xs,
  },
  tag: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    backgroundColor: theme.colors.background.secondary,
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    borderRadius: theme.borderRadius.full,
    border: `1px solid ${theme.colors.border.light}`,
  },
  goalsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  },
  goalItem: {
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.sm,
    border: `1px solid ${theme.colors.border.light}`,
  },
  goalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  goalAction: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
  },
  goalType: {
    fontSize: theme.typography.fontSize.caption,
    color: theme.colors.text.tertiary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  goalDescription: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.normal,
    margin: 0,
  },
};

export default EntryDetailView;

