import React from 'react';
import { theme } from '../../styles/theme';
import type { SuggestPrompt, JournalingType } from '../../types';

interface SuggestModalProps {
  isOpen: boolean;
  prompts: SuggestPrompt[];
  onSelectPrompt: (prompt: string) => void;
  onSelectJournalingType: (type: JournalingType) => void;
  onClose: () => void;
}

const SuggestModal: React.FC<SuggestModalProps> = ({
  isOpen,
  prompts,
  onSelectPrompt,
  onSelectJournalingType,
  onClose,
}) => {
  if (!isOpen) return null;

  const handleSelectPrompt = (promptText: string) => {
    onSelectPrompt(promptText);
    onClose();
  };

  const handleSelectJournalingType = (type: JournalingType) => {
    onSelectJournalingType(type);
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        style={styles.overlay}
        onClick={onClose}
        role="button"
        aria-label="Close suggest modal"
      />

      {/* Bottom Sheet */}
      <div style={styles.modal} role="dialog" aria-labelledby="suggest-modal-title">
        <div style={styles.handle} />

        <h2 id="suggest-modal-title" style={styles.title}>
          What would you like to explore?
        </h2>

        <div style={styles.promptsList}>
          {/* Guided Journaling Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Guided Journaling</h3>
            <div style={styles.guidedCardsContainer}>
              <button
                style={styles.guidedCard}
                onClick={() => handleSelectJournalingType('positive-psychology')}
              >
                <span style={styles.guidedEmoji}>🌱</span>
                <div style={styles.guidedContent}>
                  <h4 style={styles.guidedTitle}>Positive Psychology</h4>
                  <p style={styles.guidedDescription}>
                    Nurture strengths, cultivate gratitude, and build resilience
                  </p>
                </div>
              </button>
              
              <button
                style={styles.guidedCard}
                onClick={() => handleSelectJournalingType('nervous-system')}
              >
                <span style={styles.guidedEmoji}>🧘</span>
                <div style={styles.guidedContent}>
                  <h4 style={styles.guidedTitle}>Nervous System Rebalancing</h4>
                  <p style={styles.guidedDescription}>
                    Identify triggers and find what brings you back to calm
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Regular Prompts Section */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Quick Prompts</h3>
            <div style={styles.regularPromptsContainer}>
              {prompts.map((prompt) => (
                <button
                  key={prompt.id}
                  style={styles.promptCard}
                  onClick={() => handleSelectPrompt(prompt.text)}
                >
                  {prompt.text}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button style={styles.skipButton} onClick={onClose}>
          Skip
        </button>
      </div>
    </>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(45, 37, 32, 0.4)',
    zIndex: 300,
    animation: 'fadeIn 300ms ease-out',
  },
  modal: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    maxWidth: '428px',
    margin: '0 auto',
    height: '60%',
    maxHeight: '500px',
    backgroundColor: theme.colors.background.elevated,
    borderRadius: '24px 24px 0 0',
    zIndex: 301,
    animation: 'slideUpFromBottom 300ms ease-out',
    display: 'flex',
    flexDirection: 'column',
    padding: '12px 0 24px',
  },
  handle: {
    width: '40px',
    height: '4px',
    backgroundColor: theme.colors.border.default,
    borderRadius: '2px',
    margin: '0 auto 24px',
  },
  title: {
    fontSize: '20px',
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    textAlign: 'center',
    padding: '0 24px 16px',
    margin: 0,
  },
  promptsList: {
    flex: 1,
    overflowY: 'auto',
    padding: '0 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.lg,
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.caption,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    margin: 0,
    padding: `0 ${theme.spacing.xs}`,
  },
  guidedCardsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
  },
  guidedCard: {
    width: '100%',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background.white,
    border: `2px solid ${theme.colors.primary.softTerracotta}`,
    borderRadius: theme.borderRadius.md,
    cursor: 'pointer',
    transition: `all 150ms ease`,
    textAlign: 'left',
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  guidedEmoji: {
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
  guidedContent: {
    flex: 1,
    minWidth: 0,
  },
  guidedTitle: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: `0 0 ${theme.spacing.xs} 0`,
  },
  guidedDescription: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.normal,
    margin: 0,
  },
  regularPromptsContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
  },
  promptCard: {
    width: '100%',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background.white,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    fontSize: '15px',
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.loose,
    cursor: 'pointer',
    transition: `all 150ms ease`,
    textAlign: 'left',
  },
  skipButton: {
    margin: '16px auto 0',
    padding: '12px 24px',
    backgroundColor: 'transparent',
    border: 'none',
    color: theme.colors.text.tertiary,
    fontSize: '15px',
    cursor: 'pointer',
  },
};

export default SuggestModal;
