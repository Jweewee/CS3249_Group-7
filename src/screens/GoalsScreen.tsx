import React, { useState, useEffect } from 'react';
import { theme } from '../styles/theme';
import { useProfile } from '../contexts/ProfileContext';
import { getAllGoals, toggleGoalCompletion } from '../services/goals';
import GoalItem from '../components/goals/GoalItem';
import type { Goal } from '../types';

const GoalsScreen: React.FC = () => {
  const { currentProfile } = useProfile();
  const [goals, setGoals] = useState<Goal[]>([]);

  const loadGoals = () => {
    if (!currentProfile) return;
    const loadedGoals = getAllGoals(currentProfile.id);
    setGoals(loadedGoals);
  };

  useEffect(() => {
    if (currentProfile) {
      loadGoals();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentProfile]);

  const handleToggleComplete = (goalId: string) => {
    if (!currentProfile) return;
    toggleGoalCompletion(goalId, currentProfile.id);
    loadGoals(); // Reload to reflect changes
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Goals</h1>
      </header>

      <div style={styles.content}>
        {goals.length === 0 ? (
          <div style={styles.emptyState}>
            <span style={styles.icon}>🎯</span>
            <p style={styles.emptyText}>Your goals will appear here</p>
            <p style={styles.emptySubtitle}>
              Track your progress and check in on goals from your journal entries
            </p>
          </div>
        ) : (
          <div style={styles.goalsList}>
            {goals.map((goal) => (
              <GoalItem
                key={goal.id}
                goal={goal}
                onToggleComplete={handleToggleComplete}
              />
            ))}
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
  goalsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
    paddingBottom: theme.spacing.xl,
  },
};

export default GoalsScreen;
