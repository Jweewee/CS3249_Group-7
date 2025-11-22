import React, { useState } from 'react';
import { theme } from '../../styles/theme';
import type { Memory } from '../../types';

interface MemorySidebarProps {
  isOpen: boolean;
  memories: Memory[];
  onClose: () => void;
}

const MemorySidebar: React.FC<MemorySidebarProps> = ({ isOpen, memories, onClose }) => {
  const [expandedMemoryId, setExpandedMemoryId] = useState<string | null>(null);

  const toggleMemory = (memoryId: string) => {
    setExpandedMemoryId(expandedMemoryId === memoryId ? null : memoryId);
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'today';
    if (diffDays === 1) return 'yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 14) return '1 week ago';
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        style={styles.overlay}
        onClick={onClose}
        role="button"
        aria-label="Close memory sidebar"
      />

      {/* Sidebar */}
      <aside style={styles.sidebar} role="complementary" aria-label="Memories">
        <div style={styles.header}>
          <h2 style={styles.title}>Memories</h2>
          <button
            style={styles.closeButton}
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div style={styles.memoryList}>
          {memories.length === 0 ? (
            <p style={styles.emptyState}>No memories yet</p>
          ) : (
            memories.map((memory) => {
              const isExpanded = expandedMemoryId === memory.id;
              const displayText = isExpanded
                ? memory.content
                : memory.preview || memory.content.slice(0, 50) + '...';

              return (
                <div
                  key={memory.id}
                  style={{
                    ...styles.memoryChip,
                    backgroundColor: isExpanded ? '#DDD4CB' : theme.colors.ui.memoryChip,
                  }}
                  onClick={() => toggleMemory(memory.id)}
                  role="button"
                  tabIndex={0}
                >
                  <div style={styles.memoryContent}>
                    <span style={styles.memoryIcon}>💭</span>
                    <p style={styles.memoryText}>{displayText}</p>
                  </div>
                  <div style={styles.memoryFooter}>
                    <span style={styles.memoryDate}>
                      from {formatDate(memory.dateReferenced)}
                    </span>
                    <span style={styles.expandIcon}>
                      {isExpanded ? '▲' : '▼'}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </aside>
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
    zIndex: 200,
    animation: 'fadeIn 300ms ease-out',
  },
  sidebar: {
    position: 'fixed',
    top: 0,
    right: 0,
    width: '85%',
    maxWidth: '360px',
    height: '100%',
    backgroundColor: theme.colors.background.elevated,
    boxShadow: '-4px 0 16px rgba(45, 37, 32, 0.16)',
    zIndex: 201,
    animation: 'slideInRight 300ms ease-out',
    display: 'flex',
    flexDirection: 'column',
  },
  header: {
    height: theme.dimensions.header.height,
    padding: theme.spacing.md,
    borderBottom: `1px solid ${theme.colors.border.default}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  },
  closeButton: {
    width: '40px',
    height: '40px',
    fontSize: '28px',
    color: theme.colors.text.secondary,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
  },
  memoryList: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  },
  emptyState: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.tertiary,
    textAlign: 'center',
    padding: theme.spacing.xl,
  },
  memoryChip: {
    width: '100%',
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
  },
  memoryContent: {
    display: 'flex',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  memoryIcon: {
    fontSize: '16px',
    flexShrink: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '3px',
  },
  memoryText: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.primary,
    lineHeight: theme.typography.lineHeight.loose,
    margin: 0,
  },
  memoryFooter: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  memoryDate: {
    fontSize: '11px',
    color: theme.colors.text.tertiary,
  },
  expandIcon: {
    fontSize: '12px',
    color: theme.colors.text.secondary,
  },
};

export default MemorySidebar;
