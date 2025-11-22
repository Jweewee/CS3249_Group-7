// Profile Management Service
// Handles creation, storage, and retrieval of user profiles

import type { Profile } from '../types';

const PROFILES_STORAGE_KEY = 'goldfish_profiles';
const ACTIVE_PROFILE_KEY = 'goldfish_active_profile_id';

// Legacy keys for migration
const LEGACY_PROFILES_KEY = 'dory_profiles';
const LEGACY_ACTIVE_PROFILE_KEY = 'dory_active_profile_id';

/**
 * Migrate data from old Dory keys to new Goldfish keys
 * This runs automatically to preserve user data across the rename
 */
function migrateFromDoryToGoldfish(): void {
  try {
    // Check if migration is needed
    const hasNewData = localStorage.getItem(PROFILES_STORAGE_KEY);
    const hasOldData = localStorage.getItem(LEGACY_PROFILES_KEY);

    if (hasOldData && !hasNewData) {
      console.log('🔄 Migrating Dory data to Goldfish...');

      // Migrate profiles
      const oldProfiles = localStorage.getItem(LEGACY_PROFILES_KEY);
      if (oldProfiles) {
        localStorage.setItem(PROFILES_STORAGE_KEY, oldProfiles);
      }

      // Migrate active profile ID
      const oldActiveProfile = localStorage.getItem(LEGACY_ACTIVE_PROFILE_KEY);
      if (oldActiveProfile) {
        localStorage.setItem(ACTIVE_PROFILE_KEY, oldActiveProfile);

        // Migrate profile-specific data
        const profileId = JSON.parse(oldActiveProfile);
        const dataTypes = ['memories', 'conversations', 'goals'];

        dataTypes.forEach(dataType => {
          const oldKey = `dory_profile_${profileId}_${dataType}`;
          const newKey = `goldfish_profile_${profileId}_${dataType}`;
          const data = localStorage.getItem(oldKey);
          if (data) {
            localStorage.setItem(newKey, data);
            localStorage.removeItem(oldKey);
          }
        });
      }

      // Migrate old non-profile-specific memories if they exist
      const oldMemories = localStorage.getItem('dory_memories');
      if (oldMemories) {
        localStorage.setItem('goldfish_memories', oldMemories);
        localStorage.removeItem('dory_memories');
      }

      // Clean up old keys
      localStorage.removeItem(LEGACY_PROFILES_KEY);
      localStorage.removeItem(LEGACY_ACTIVE_PROFILE_KEY);

      console.log('✅ Migration from Dory to Goldfish complete');
    }
  } catch (error) {
    console.error('Error during Dory to Goldfish migration:', error);
  }
}

// Run migration on module load
migrateFromDoryToGoldfish();

/**
 * Generate a unique profile ID
 */
function generateProfileId(): string {
  return `profile_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get all profiles from storage
 */
export function getAllProfiles(): Profile[] {
  try {
    const stored = localStorage.getItem(PROFILES_STORAGE_KEY);
    if (stored) {
      const profiles = JSON.parse(stored);
      // Convert date strings back to Date objects
      return profiles.map((p: Profile) => ({
        ...p,
        createdAt: new Date(p.createdAt),
      }));
    }
  } catch (error) {
    console.error('Error loading profiles from storage:', error);
  }
  return [];
}

/**
 * Save profiles to storage
 */
function saveProfiles(profiles: Profile[]): void {
  try {
    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(profiles));
  } catch (error) {
    console.error('Error saving profiles to storage:', error);
  }
}

/**
 * Create a new profile
 */
export function createProfile(name: string, avatar?: string): Profile {
  const profiles = getAllProfiles();
  
  const newProfile: Profile = {
    id: generateProfileId(),
    name: name.trim(),
    avatar: avatar || '👤',
    createdAt: new Date(),
  };

  profiles.push(newProfile);
  saveProfiles(profiles);

  console.log('✅ Created profile:', newProfile.name);
  return newProfile;
}

/**
 * Get a profile by ID
 */
export function getProfile(profileId: string): Profile | null {
  const profiles = getAllProfiles();
  return profiles.find(p => p.id === profileId) || null;
}

/**
 * Update a profile
 */
export function updateProfile(
  profileId: string,
  updates: Partial<Pick<Profile, 'name' | 'avatar'>>
): Profile | null {
  const profiles = getAllProfiles();
  const index = profiles.findIndex(p => p.id === profileId);

  if (index === -1) {
    console.error('Profile not found:', profileId);
    return null;
  }

  profiles[index] = {
    ...profiles[index],
    ...updates,
    name: updates.name?.trim() || profiles[index].name,
  };

  saveProfiles(profiles);
  console.log('✅ Updated profile:', profileId);
  return profiles[index];
}

/**
 * Delete a profile and all its associated data
 */
export function deleteProfile(profileId: string): boolean {
  const profiles = getAllProfiles();
  const filtered = profiles.filter(p => p.id !== profileId);

  if (filtered.length === profiles.length) {
    console.error('Profile not found for deletion:', profileId);
    return false;
  }

  saveProfiles(filtered);

  // Delete all profile-specific data
  const profileDataKeys = [
    `goldfish_profile_${profileId}_memories`,
    `goldfish_profile_${profileId}_conversations`,
    `goldfish_profile_${profileId}_goals`,
  ];

  profileDataKeys.forEach(key => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error deleting ${key}:`, error);
    }
  });

  // If this was the active profile, switch to another or clear active
  const activeProfileId = getActiveProfileId();
  if (activeProfileId === profileId) {
    const newActiveProfile = filtered.length > 0 ? filtered[0].id : null;
    setActiveProfileId(newActiveProfile);
  }

  console.log('✅ Deleted profile:', profileId);
  return true;
}

/**
 * Get the active profile ID
 */
export function getActiveProfileId(): string | null {
  try {
    return localStorage.getItem(ACTIVE_PROFILE_KEY);
  } catch (error) {
    console.error('Error getting active profile ID:', error);
    return null;
  }
}

/**
 * Set the active profile ID
 */
export function setActiveProfileId(profileId: string | null): void {
  try {
    if (profileId) {
      localStorage.setItem(ACTIVE_PROFILE_KEY, profileId);
    } else {
      localStorage.removeItem(ACTIVE_PROFILE_KEY);
    }
  } catch (error) {
    console.error('Error setting active profile ID:', error);
  }
}

/**
 * Get the active profile
 */
export function getActiveProfile(): Profile | null {
  const activeId = getActiveProfileId();
  if (!activeId) {
    return null;
  }
  return getProfile(activeId);
}

/**
 * Initialize profiles - creates default profile if none exist
 * Also handles migration from old storage format
 */
export function initializeProfiles(): Profile {
  const profiles = getAllProfiles();

  // If profiles exist, ensure one is active
  if (profiles.length > 0) {
    const activeId = getActiveProfileId();
    if (!activeId || !profiles.find(p => p.id === activeId)) {
      // Set first profile as active
      setActiveProfileId(profiles[0].id);
      return profiles[0];
    }
    return profiles.find(p => p.id === activeId) || profiles[0];
  }

  // Migrate old data if it exists
  const oldMemories = localStorage.getItem('goldfish_memories');
  if (oldMemories) {
    console.log('🔄 Migrating old data to default profile...');
    try {
      const memories = JSON.parse(oldMemories);
      const defaultProfile = createProfile('Default Profile', '👤');

      // Migrate memories to new profile
      localStorage.setItem(
        `goldfish_profile_${defaultProfile.id}_memories`,
        JSON.stringify(memories)
      );

      // Remove old storage
      localStorage.removeItem('goldfish_memories');

      setActiveProfileId(defaultProfile.id);
      console.log('✅ Migration complete');
      return defaultProfile;
    } catch (error) {
      console.error('Error during migration:', error);
    }
  }

  // Create default profile
  const defaultProfile = createProfile('Default Profile', '👤');
  setActiveProfileId(defaultProfile.id);
  return defaultProfile;
}

/**
 * Get storage key for profile-specific data
 */
export function getProfileStorageKey(profileId: string, dataType: 'memories' | 'conversations' | 'goals'): string {
  return `goldfish_profile_${profileId}_${dataType}`;
}

