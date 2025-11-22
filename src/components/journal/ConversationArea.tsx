import React, { useEffect, useRef } from 'react';
import { theme } from '../../styles/theme';
import type { Message } from '../../types';
import MessageBubble from './MessageBubble';
import LoadingDots from '../common/LoadingDots';

interface ConversationAreaProps {
  messages: Message[];
  isLoading?: boolean;
}

const ConversationArea: React.FC<ConversationAreaProps> = ({ messages, isLoading = false }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  return (
    <div ref={containerRef} style={styles.container}>
      {messages.length === 0 && !isLoading ? (
        <div style={styles.emptyState}>
          <p style={styles.emptyStateText}>What's on your mind?</p>
        </div>
      ) : (
        <div style={styles.messagesList}>
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          {isLoading && (
            <div style={styles.loadingContainer}>
              <LoadingDots />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
    paddingBottom: '300px', // Account for InputArea height
    backgroundColor: theme.colors.background.primary,
  },
  emptyState: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    gap: theme.spacing.sm,
  },
  emptyStateText: {
    fontSize: theme.typography.fontSize.h2,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.text.tertiary,
    margin: 0,
  },
  emptyStatePlaceholder: {
    fontSize: theme.typography.fontSize.body,
    color: theme.colors.text.tertiary,
    margin: 0,
  },
  messagesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  loadingContainer: {
    display: 'flex',
    justifyContent: 'flex-start',
    paddingLeft: theme.spacing.md,
  },
};

export default ConversationArea;
