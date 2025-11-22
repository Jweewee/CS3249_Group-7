import React, { useState } from 'react';
import { theme } from '../../styles/theme';
import type { ConversationSummary, Goal } from '../../types';

interface SummaryScreenProps {
  summary: ConversationSummary;
  onBack: () => void;
  onShare: () => void;
  onSaveGoals?: (goals: Goal[]) => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ summary, onBack, onShare, onSaveGoals }) => {
  const [selectedGoalIds, setSelectedGoalIds] = useState<string[]>([]);
  const [goalsSaved, setGoalsSaved] = useState(false);

  const toggleGoalSelection = (goalId: string) => {
    setSelectedGoalIds(prev => 
      prev.includes(goalId) 
        ? prev.filter(id => id !== goalId)
        : [...prev, goalId]
    );
  };

  const handleSaveGoals = () => {
    const selectedGoals = summary.goals.filter(goal => selectedGoalIds.includes(goal.id));
    if (selectedGoals.length > 0 && onSaveGoals) {
      onSaveGoals(selectedGoals);
      setGoalsSaved(true);
      setTimeout(() => setGoalsSaved(false), 2000);
    }
  };
  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <button style={styles.backButton} onClick={onBack} aria-label="Go back">
          <div style={styles.iconContainer}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M15 18l-6-6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </button>
        <button style={styles.shareButton} onClick={onShare} aria-label="Share entry">
          <div style={styles.iconContainer}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <polyline points="16 6 12 2 8 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <line x1="12" y1="2" x2="12" y2="15" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </button>
      </header>

      {/* Content */}
      <div style={styles.content}>
        {/* Key Phrase */}
        <div style={styles.keyPhraseSection}>
          <div style={styles.emoji}>{summary.keyPhrase.emoji}</div>
          <h1 style={styles.keyPhraseText}>{summary.keyPhrase.text}</h1>
        </div>

        <div style={styles.divider} />

        {/* Reflection */}
        <div style={styles.reflectionSection}>
          <p style={styles.reflectionText}>{summary.reflection}</p>
        </div>

        <div style={styles.divider} />

        {/* Insight */}
        <div style={styles.insightSection}>
          <div style={styles.insightLabel}>
            <span style={styles.insightIcon}>💡</span>
            <span style={styles.insightLabelText}>INSIGHT</span>
          </div>
          <p style={styles.insightText}>{summary.insight}</p>
        </div>

        <div style={styles.divider} />

        {/* Goals */}
        {summary.goals.length > 0 && (
          <>
            <div style={styles.goalsSection}>
              <div style={styles.goalsHeader}>
                <span style={styles.goalsIcon}>🎯</span>
                <h2 style={styles.goalsTitle}>Goals</h2>
              </div>
              <p style={styles.goalsSubtitle}>
                Select the goals you'd like to track
              </p>
              <div style={styles.goalsList}>
                {summary.goals.map((goal) => (
                  <label key={goal.id} style={styles.goalCheckboxLabel}>
                    <input
                      type="checkbox"
                      checked={selectedGoalIds.includes(goal.id)}
                      onChange={() => toggleGoalSelection(goal.id)}
                      style={styles.checkbox}
                    />
                    <div style={styles.goalContent}>
                      <div style={styles.goalAction}>{goal.action}</div>
                      <div style={styles.goalDescription}>{goal.description}</div>
                    </div>
                  </label>
                ))}
              </div>
              {selectedGoalIds.length > 0 && (
                <button 
                  style={goalsSaved ? styles.saveButtonSaved : styles.saveButton}
                  onClick={handleSaveGoals}
                  disabled={goalsSaved}
                >
                  {goalsSaved ? '✓ Goals Saved!' : `Save ${selectedGoalIds.length} Goal${selectedGoalIds.length > 1 ? 's' : ''}`}
                </button>
              )}
            </div>

            <div style={styles.divider} />
          </>
        )}

        {/* Mood & Topics */}
        <div style={styles.moodTopicsSection}>
          <h3 style={styles.moodTopicsLabel}>Mood & Topics</h3>
          <div style={styles.tagContainer}>
            {[...summary.moods, ...summary.topics].map((tag, index) => (
              <span key={index} style={styles.tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.background.primary,
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    height: theme.dimensions.header.height,
    padding: `0 ${theme.spacing.md}`,
    backgroundColor: theme.colors.background.primary,
    borderBottom: `1px solid ${theme.colors.border.default}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.text.primary,
    cursor: 'pointer',
    backgroundColor: 'transparent',
    border: 'none',
    padding: 0,
  },
  shareButton: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.text.secondary,
    cursor: 'pointer',
    backgroundColor: 'transparent',
    border: 'none',
    padding: 0,
  },
  iconContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: theme.borderRadius.sm,
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '4px',
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
  },
  keyPhraseSection: {
    padding: `${theme.spacing.xl} ${theme.spacing.lg} ${theme.spacing.lg}`,
    backgroundColor: theme.colors.background.elevated,
    borderRadius: theme.borderRadius.lg,
    marginBottom: theme.spacing.lg,
  },
  emoji: {
    fontSize: '32px',
    marginBottom: theme.spacing.sm,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '64px',
    height: '64px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '12px',
  },
  keyPhraseText: {
    fontSize: theme.typography.fontSize.h2,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.normal,
    margin: 0,
  },
  divider: {
    width: '100%',
    height: '1px',
    backgroundColor: theme.colors.border.default,
    margin: `${theme.spacing.lg} 0`,
  },
  reflectionSection: {
    padding: `0 ${theme.spacing.sm}`,
  },
  reflectionText: {
    fontSize: theme.typography.fontSize.body,
    lineHeight: theme.typography.lineHeight.veryLoose,
    color: theme.colors.text.primary,
    textAlign: 'left',
    margin: 0,
  },
  insightSection: {
    padding: theme.spacing.lg,
    backgroundColor: theme.colors.ui.goldfishMessageBg,
    borderRadius: theme.borderRadius.md,
    borderLeft: `4px solid ${theme.colors.primary.softTerracotta}`,
    margin: `0 ${theme.spacing.sm}`,
  },
  insightLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: '6px',
  },
  insightIcon: {
    fontSize: '20px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '3px',
  },
  insightLabelText: {
    fontSize: theme.typography.fontSize.caption,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.primary.mutedClay,
    letterSpacing: '0.5px',
  },
  insightText: {
    fontSize: '15px',
    lineHeight: theme.typography.lineHeight.loose,
    color: theme.colors.text.primary,
    fontStyle: 'italic',
    margin: 0,
  },
  goalsSection: {
    padding: `0 ${theme.spacing.sm}`,
  },
  goalsHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  goalsIcon: {
    fontSize: '20px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '28px',
    height: '28px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '3px',
  },
  goalsTitle: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: 0,
    textTransform: 'capitalize',
  },
  goalsSubtitle: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    margin: `${theme.spacing.xs} 0 ${theme.spacing.md} 0`,
  },
  goalsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
    margin: 0,
    padding: 0,
  },
  goalCheckboxLabel: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    padding: theme.spacing.sm,
    backgroundColor: theme.colors.background.white,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
  },
  checkbox: {
    width: '20px',
    height: '20px',
    marginTop: '2px',
    cursor: 'pointer',
    flexShrink: 0,
    accentColor: theme.colors.primary.softTerracotta,
  },
  goalContent: {
    flex: 1,
    minWidth: 0,
  },
  goalAction: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  goalDescription: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.normal,
  },
  saveButton: {
    width: '100%',
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.primary.softTerracotta,
    color: theme.colors.background.white,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.semibold,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
  },
  saveButtonSaved: {
    width: '100%',
    marginTop: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.ui.success,
    color: theme.colors.background.white,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.semibold,
    cursor: 'default',
  },
  moodTopicsSection: {
    padding: `0 ${theme.spacing.sm} ${theme.spacing.xl}`,
  },
  moodTopicsLabel: {
    fontSize: theme.typography.fontSize.bodySmall,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.secondary,
    marginBottom: '12px',
  },
  tagContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  tag: {
    padding: '6px 12px',
    backgroundColor: theme.colors.ui.memoryChip,
    borderRadius: '16px',
    fontSize: '13px',
    color: theme.colors.text.primary,
    border: `1px solid ${theme.colors.border.default}`,
  },
};

export default SummaryScreen;
