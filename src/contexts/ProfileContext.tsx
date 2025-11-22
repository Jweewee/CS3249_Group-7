// Profile Context
// Provides current profile and profile management functions throughout the app

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import type { Profile } from '../types';
import {
  getAllProfiles,
  getActiveProfile,
  setActiveProfileId,
  createProfile as createProfileService,
  updateProfile as updateProfileService,
  deleteProfile as deleteProfileService,
  initializeProfiles,
} from '../services/profile';

interface ProfileContextType {
  currentProfile: Profile | null;
  profiles: Profile[];
  isLoading: boolean;
  switchProfile: (profileId: string) => void;
  createProfile: (name: string, avatar?: string) => Profile;
  updateProfile: (profileId: string, updates: Partial<Pick<Profile, 'name' | 'avatar'>>) => Profile | null;
  deleteProfile: (profileId: string) => boolean;
  refreshProfiles: () => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const useProfile = () => {
  const context = useContext(ProfileContext);
  if (!context) {
    throw new Error('useProfile must be used within a ProfileProvider');
  }
  return context;
};

interface ProfileProviderProps {
  children: React.ReactNode;
}

export const ProfileProvider: React.FC<ProfileProviderProps> = ({ children }) => {
  const [currentProfile, setCurrentProfile] = useState<Profile | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Load profiles and active profile on mount
  useEffect(() => {
    const initialize = () => {
      try {
        // Initialize profiles (creates default if needed, migrates old data)
        const activeProfile = initializeProfiles();
        const allProfiles = getAllProfiles();

        if (activeProfile) {
          setCurrentProfile(activeProfile);
          setProfiles(allProfiles);
        } else {
          // Fallback: create a default profile if initialization failed
          console.warn('Profile initialization returned null, creating default profile');
          const defaultProfile = createProfileService('Default Profile', '👤');
          setActiveProfileId(defaultProfile.id);
          setCurrentProfile(defaultProfile);
          setProfiles([defaultProfile]);
        }
        setIsLoading(false);
      } catch (error) {
        console.error('Error initializing profiles:', error);
        // Create a fallback profile on error
        try {
          const fallbackProfile = createProfileService('Default Profile', '👤');
          setActiveProfileId(fallbackProfile.id);
          setCurrentProfile(fallbackProfile);
          setProfiles([fallbackProfile]);
        } catch (fallbackError) {
          console.error('Failed to create fallback profile:', fallbackError);
        }
        setIsLoading(false);
      }
    };

    initialize();
  }, []);

  const refreshProfiles = useCallback(() => {
    const allProfiles = getAllProfiles();
    const active = getActiveProfile();
    setProfiles(allProfiles);
    setCurrentProfile(active);
  }, []);

  const switchProfile = useCallback((profileId: string) => {
    setActiveProfileId(profileId);
    const profile = getActiveProfile();
    setCurrentProfile(profile);
    
    // Trigger a page reload to ensure all components use the new profile
    // This is simpler than trying to reset all component state
    window.location.reload();
  }, []);

  const createProfile = useCallback((name: string, avatar?: string) => {
    const newProfile = createProfileService(name, avatar);
    refreshProfiles();
    return newProfile;
  }, [refreshProfiles]);

  const updateProfile = useCallback((profileId: string, updates: Partial<Pick<Profile, 'name' | 'avatar'>>) => {
    const updated = updateProfileService(profileId, updates);
    if (updated) {
      refreshProfiles();
      // If updating current profile, update state
      if (currentProfile?.id === profileId) {
        setCurrentProfile(updated);
      }
    }
    return updated;
  }, [refreshProfiles, currentProfile]);

  const deleteProfile = useCallback((profileId: string) => {
    const deleted = deleteProfileService(profileId);
    if (deleted) {
      refreshProfiles();
      // If deleted current profile, switch to another
      const active = getActiveProfile();
      if (!active) {
        // No profiles left, reload to initialize default
        window.location.reload();
      } else {
        setCurrentProfile(active);
      }
    }
    return deleted;
  }, [refreshProfiles]);

  const value: ProfileContextType = {
    currentProfile,
    profiles,
    isLoading,
    switchProfile,
    createProfile,
    updateProfile,
    deleteProfile,
    refreshProfiles,
  };

  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
};

