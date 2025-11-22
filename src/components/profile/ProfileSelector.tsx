// Profile Selector Component
// Dropdown to switch between profiles

import React, { useState, useRef, useEffect } from 'react';
import { theme } from '../../styles/theme';
import { useProfile } from '../../contexts/ProfileContext';

interface ProfileSelectorProps {
  onManageClick?: () => void;
}

const ProfileSelector: React.FC<ProfileSelectorProps> = ({ onManageClick }) => {
  const { currentProfile, profiles, switchProfile, isLoading } = useProfile();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleProfileSelect = (profileId: string) => {
    if (profileId !== currentProfile?.id) {
      switchProfile(profileId);
    }
    setIsOpen(false);
  };

  if (isLoading || !currentProfile) {
    return (
      <div style={styles.loading}>
        <span style={styles.avatar}>👤</span>
      </div>
    );
  }

  return (
    <div ref={dropdownRef} style={styles.container}>
      <button
        style={styles.trigger}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Switch profile"
        aria-expanded={isOpen}
      >
        <span style={styles.avatar}>{currentProfile.avatar || '👤'}</span>
        <span style={styles.name}>{currentProfile.name}</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          style={{
            ...styles.chevron,
            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
          }}
        >
          <path d="M4 6 L8 10 L12 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {isOpen && (
        <div style={styles.dropdown}>
          <div style={styles.profileList}>
            {profiles.map((profile) => (
              <button
                key={profile.id}
                style={{
                  ...styles.profileItem,
                  ...(profile.id === currentProfile.id && styles.profileItemActive),
                }}
                onClick={() => handleProfileSelect(profile.id)}
              >
                <span style={styles.profileAvatar}>{profile.avatar || '👤'}</span>
                <span style={styles.profileName}>{profile.name}</span>
                {profile.id === currentProfile.id && (
                  <span style={styles.checkmark}>✓</span>
                )}
              </button>
            ))}
          </div>
          {onManageClick && (
            <div style={styles.footer}>
              <button style={styles.manageButton} onClick={onManageClick}>
                Manage Profiles
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    position: 'relative',
  },
  loading: {
    display: 'flex',
    alignItems: 'center',
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    minWidth: '60px',
  },
  trigger: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: `${theme.spacing.xs} ${theme.spacing.sm}`,
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: theme.borderRadius.md,
    cursor: 'pointer',
    transition: `background-color ${theme.animations.standard}`,
    color: theme.colors.text.primary,
  },
  avatar: {
    fontSize: '20px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '4px',
  },
  name: {
    fontSize: theme.typography.fontSize.bodySmall,
    fontWeight: theme.typography.fontWeight.medium,
    maxWidth: '120px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  chevron: {
    transition: `transform ${theme.animations.standard}`,
    color: theme.colors.text.secondary,
  },
  dropdown: {
    position: 'absolute',
    top: '100%',
    right: 0,
    marginTop: theme.spacing.xs,
    minWidth: '200px',
    backgroundColor: theme.colors.background.white,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    boxShadow: theme.shadows.md,
    zIndex: 1000,
    overflow: 'hidden',
  },
  profileList: {
    display: 'flex',
    flexDirection: 'column',
    padding: theme.spacing.xs,
  },
  profileItem: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: theme.borderRadius.sm,
    cursor: 'pointer',
    transition: `background-color ${theme.animations.standard}`,
    textAlign: 'left',
    width: '100%',
  },
  profileItemActive: {
    backgroundColor: theme.colors.background.primary,
  },
  profileAvatar: {
    fontSize: '20px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '4px',
  },
  profileName: {
    flex: 1,
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.primary,
  },
  checkmark: {
    color: theme.colors.primary.softTerracotta,
    fontWeight: theme.typography.fontWeight.semibold,
  },
  footer: {
    borderTop: `1px solid ${theme.colors.border.default}`,
    padding: theme.spacing.xs,
  },
  manageButton: {
    width: '100%',
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: theme.borderRadius.sm,
    cursor: 'pointer',
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.secondary,
    transition: `color ${theme.animations.standard}`,
    textAlign: 'left',
  },
};

export default ProfileSelector;

