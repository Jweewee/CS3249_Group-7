// Goals Storage Service
// Handles saving and retrieving goals per profile

import type { Goal } from '../types';
import { getProfileStorageKey } from './profile';

/**
 * Get all goals for a profile
 */
export function getAllGoals(profileId: string): Goal[] {
  try {
    const storageKey = getProfileStorageKey(profileId, 'goals');
    const stored = localStorage.getItem(storageKey);
    
    if (stored) {
      const goals = JSON.parse(stored);
      // Convert date strings back to Date objects
      return goals.map((goal: Goal) => ({
        ...goal,
        createdAt: new Date(goal.createdAt),
      }));
    }
  } catch (error) {
    console.error('Error loading goals from storage:', error);
  }
  return [];
}

/**
 * Save goals to storage
 */
function saveGoals(goals: Goal[], profileId: string): void {
  try {
    const storageKey = getProfileStorageKey(profileId, 'goals');
    localStorage.setItem(storageKey, JSON.stringify(goals));
  } catch (error) {
    console.error('Error saving goals to storage:', error);
  }
}

/**
 * Add a single goal
 */
export function addGoal(goal: Goal, profileId: string): Goal {
  const goals = getAllGoals(profileId);
  
  const newGoal: Goal = {
    ...goal,
    completed: false,
    createdAt: new Date(),
  };

  goals.unshift(newGoal); // Add to beginning (newest first)
  saveGoals(goals, profileId);

  console.log('✅ Added goal:', newGoal.action);
  return newGoal;
}

/**
 * Add multiple goals at once
 */
export function addGoals(goalsToAdd: Goal[], profileId: string): Goal[] {
  const existingGoals = getAllGoals(profileId);
  
  const newGoals = goalsToAdd.map(goal => ({
    ...goal,
    completed: false,
    createdAt: new Date(),
  }));

  // Add new goals to the beginning
  const updatedGoals = [...newGoals, ...existingGoals];
  saveGoals(updatedGoals, profileId);

  console.log(`✅ Added ${newGoals.length} goals`);
  return newGoals;
}

/**
 * Toggle goal completion status
 */
export function toggleGoalCompletion(goalId: string, profileId: string): void {
  const goals = getAllGoals(profileId);
  const goalIndex = goals.findIndex(g => g.id === goalId);

  if (goalIndex === -1) {
    console.error('Goal not found:', goalId);
    return;
  }

  goals[goalIndex].completed = !goals[goalIndex].completed;
  saveGoals(goals, profileId);

  console.log('✅ Toggled goal completion:', goals[goalIndex].action, '→', goals[goalIndex].completed);
}

/**
 * Delete a goal
 */
export function deleteGoal(goalId: string, profileId: string): boolean {
  const goals = getAllGoals(profileId);
  const filtered = goals.filter(g => g.id !== goalId);

  if (filtered.length === goals.length) {
    console.error('Goal not found for deletion:', goalId);
    return false;
  }

  saveGoals(filtered, profileId);
  console.log('✅ Deleted goal:', goalId);
  return true;
}

