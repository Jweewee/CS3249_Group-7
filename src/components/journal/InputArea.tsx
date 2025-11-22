import React, { useState, useRef, useEffect } from 'react';
import { theme } from '../../styles/theme';

interface InputAreaProps {
  value: string;
  onChange: (value: string) => void;
  onSend: () => void;
  onSuggest: () => void;
  onFinish: () => void;
  disabled?: boolean;
  hasMessages: boolean;
}

const InputArea: React.FC<InputAreaProps> = ({
  value,
  onChange,
  onSend,
  onSuggest,
  onFinish,
  disabled = false,
  hasMessages,
}) => {
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [value]);

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim()) {
        onSend();
      }
    }
  };

  const handleVoiceClick = () => {
    setIsRecording(!isRecording);
    // TODO: Implement actual voice recording
    console.log('Voice recording:', !isRecording ? 'started' : 'stopped');
  };

  const handleImageClick = () => {
    // TODO: Implement image picker
    console.log('Image picker clicked');
  };

  return (
    <div style={styles.container}>
      <style>{`
        textarea::placeholder {
          color: #9A9089;
          opacity: 0.5;
        }
      `}</style>
      <div style={styles.inputWrapper}>
        <textarea
          ref={textareaRef}
          style={styles.textarea}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Write"
          aria-label="Journal entry text"
          disabled={disabled}
          rows={1}
        />
      </div>

      <div style={styles.inputModes}>
        <button
          style={{
            ...styles.iconButton,
            color: isRecording ? theme.colors.ui.error : theme.colors.text.secondary,
          }}
          onClick={handleVoiceClick}
          aria-label="Record voice entry"
        >
          🎤
        </button>
        <button
          style={styles.iconButton}
          onClick={handleImageClick}
          aria-label="Add image or scan journal"
        >
          📷
        </button>
      </div>

      {isRecording && (
        <div style={styles.recordingIndicator}>
          <span style={styles.recordingText}>Recording...</span>
        </div>
      )}

      <div style={styles.actionButtons}>
        <button
          style={styles.suggestButton}
          onClick={onSuggest}
          aria-label="Get writing prompts"
        >
          Suggest
        </button>
        <button
          style={{
            ...styles.finishButton,
            ...((!hasMessages || disabled) && styles.disabledButton),
          }}
          onClick={onFinish}
          disabled={!hasMessages || disabled}
          aria-label="Finish and view summary"
        >
          Finish Entry
        </button>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'fixed',
    bottom: theme.dimensions.tabBar.height,
    left: 0,
    right: 0,
    minHeight: theme.dimensions.inputArea.minHeight,
    padding: '12px 16px',
    backgroundColor: theme.colors.background.primary,
    maxWidth: '428px',
    margin: '0 auto',
  },
  inputWrapper: {
    width: '100%',
    marginBottom: theme.spacing.sm,
  },
  textarea: {
    width: '100%',
    minHeight: '100px',
    maxHeight: '200px',
    padding: '16px',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.body,
    color: theme.colors.text.primary,
    fontFamily: theme.typography.fontFamily.system,
    lineHeight: theme.typography.lineHeight.loose,
    resize: 'none',
    outline: 'none',
  },
  inputModes: {
    display: 'flex',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  iconButton: {
    fontSize: '24px',
    color: theme.colors.text.secondary,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
    padding: theme.spacing.xs,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '40px',
    height: '40px',
    borderRadius: theme.borderRadius.sm,
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
  },
  recordingIndicator: {
    marginBottom: theme.spacing.sm,
  },
  recordingText: {
    fontSize: theme.typography.fontSize.caption,
    color: theme.colors.ui.error,
  },
  actionButtons: {
    display: 'flex',
    gap: theme.spacing.sm,
    justifyContent: 'flex-end',
  },
  suggestButton: {
    padding: '10px 20px',
    backgroundColor: 'transparent',
    border: `1.5px solid ${theme.colors.primary.softTerracotta}`,
    borderRadius: theme.borderRadius.md,
    color: theme.colors.primary.softTerracotta,
    fontSize: '15px',
    fontWeight: theme.typography.fontWeight.medium,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
  },
  finishButton: {
    padding: '10px 20px',
    backgroundColor: theme.colors.primary.softTerracotta,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    color: theme.colors.background.elevated,
    fontSize: '15px',
    fontWeight: theme.typography.fontWeight.medium,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
  },
  disabledButton: {
    opacity: 0.4,
    pointerEvents: 'none',
  },
};

export default InputArea;
