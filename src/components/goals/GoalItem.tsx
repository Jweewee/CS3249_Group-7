// Goal Item Component
// Displays a single goal with completion checkbox

import React from 'react';
import { theme } from '../../styles/theme';
import type { Goal } from '../../types';

interface GoalItemProps {
  goal: Goal;
  onToggleComplete: (id: string) => void;
}

const GoalItem: React.FC<GoalItemProps> = ({ goal, onToggleComplete }) => {
  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'immediate':
        return 'Immediate';
      case 'recurring':
        return 'Recurring';
      case 'communication':
        return 'Communication';
      case 'meta':
        return 'Meta';
      default:
        return type;
    }
  };

  return (
    <label 
      style={{
        ...styles.container,
        opacity: goal.completed ? 0.6 : 1,
      }}
    >
      <input
        type="checkbox"
        checked={goal.completed || false}
        onChange={() => onToggleComplete(goal.id)}
        style={styles.checkbox}
      />
      <div style={styles.content}>
        <div 
          style={{
            ...styles.action,
            textDecoration: goal.completed ? 'line-through' : 'none',
          }}
        >
          {goal.action}
        </div>
        <div 
          style={{
            ...styles.description,
            textDecoration: goal.completed ? 'line-through' : 'none',
          }}
        >
          {goal.description}
        </div>
        <div style={styles.meta}>
          <span style={styles.typeBadge}>{getTypeLabel(goal.type)}</span>
          <span style={styles.dot}>•</span>
          <span style={styles.date}>Created {formatDate(goal.createdAt)}</span>
        </div>
      </div>
    </label>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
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
  content: {
    flex: 1,
    minWidth: 0,
  },
  action: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.xs,
  },
  description: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    lineHeight: theme.typography.lineHeight.normal,
    marginBottom: theme.spacing.xs,
  },
  meta: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.xs,
    fontSize: theme.typography.fontSize.caption,
    color: theme.colors.text.tertiary,
  },
  typeBadge: {
    padding: `2px ${theme.spacing.xs}`,
    backgroundColor: theme.colors.background.secondary,
    borderRadius: theme.borderRadius.sm,
    fontSize: theme.typography.fontSize.caption,
    fontWeight: theme.typography.fontWeight.medium,
    textTransform: 'capitalize',
  },
  dot: {
    fontSize: '8px',
  },
  date: {},
};

export default GoalItem;

