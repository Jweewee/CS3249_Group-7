// Profile Manager Modal
// Create, edit, and delete profiles

import React, { useState, useEffect } from 'react';
import { theme } from '../../styles/theme';
import { useProfile } from '../../contexts/ProfileContext';
import type { Profile } from '../../types';

interface ProfileManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

const ProfileManager: React.FC<ProfileManagerProps> = ({ isOpen, onClose }) => {
  const { profiles, currentProfile, createProfile, updateProfile, deleteProfile } = useProfile();
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [newProfileName, setNewProfileName] = useState('');
  const [newProfileAvatar, setNewProfileAvatar] = useState('👤');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  // Reset form when modal opens/closes
  useEffect(() => {
    if (!isOpen) {
      setEditingProfile(null);
      setNewProfileName('');
      setNewProfileAvatar('👤');
      setDeleteConfirmId(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCreateProfile = () => {
    if (newProfileName.trim()) {
      createProfile(newProfileName.trim(), newProfileAvatar);
      setNewProfileName('');
      setNewProfileAvatar('👤');
    }
  };

  const handleUpdateProfile = () => {
    if (editingProfile && newProfileName.trim()) {
      updateProfile(editingProfile.id, {
        name: newProfileName.trim(),
        avatar: newProfileAvatar,
      });
      setEditingProfile(null);
      setNewProfileName('');
      setNewProfileAvatar('👤');
    }
  };

  const handleDeleteProfile = (profileId: string) => {
    if (deleteConfirmId === profileId) {
      deleteProfile(profileId);
      setDeleteConfirmId(null);
      if (profiles.length === 1) {
        // Last profile deleted, modal will close on reload
        onClose();
      }
    } else {
      setDeleteConfirmId(profileId);
    }
  };

  const startEditing = (profile: Profile) => {
    setEditingProfile(profile);
    setNewProfileName(profile.name);
    setNewProfileAvatar(profile.avatar || '👤');
    setDeleteConfirmId(null);
  };

  const cancelEditing = () => {
    setEditingProfile(null);
    setNewProfileName('');
    setNewProfileAvatar('👤');
  };

  const commonAvatars = ['👤', '🧑', '👨', '👩', '🧑‍💼', '🧑‍🎓', '🧑‍🎨', '🧑‍🔬', '👨‍💻', '👩‍💻'];

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div style={styles.header}>
          <h2 style={styles.title}>Manage Profiles</h2>
          <button style={styles.closeButton} onClick={onClose} aria-label="Close">
            ✕
          </button>
        </div>

        <div style={styles.content}>
          {/* Create New Profile */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>
              {editingProfile ? 'Edit Profile' : 'Create New Profile'}
            </h3>
            <div style={styles.form}>
              <div style={styles.avatarSelector}>
                <label style={styles.label}>Avatar</label>
                <div style={styles.avatarGrid}>
                  {commonAvatars.map((avatar) => (
                    <button
                      key={avatar}
                      style={{
                        ...styles.avatarOption,
                        ...(newProfileAvatar === avatar && styles.avatarOptionActive),
                      }}
                      onClick={() => setNewProfileAvatar(avatar)}
                    >
                      {avatar}
                    </button>
                  ))}
                </div>
              </div>
              <div style={styles.nameInput}>
                <label style={styles.label}>Name</label>
                <input
                  type="text"
                  value={newProfileName}
                  onChange={(e) => setNewProfileName(e.target.value)}
                  placeholder="Profile name"
                  style={styles.input}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      editingProfile ? handleUpdateProfile() : handleCreateProfile();
                    }
                  }}
                  autoFocus
                />
              </div>
              <div style={styles.formActions}>
                {editingProfile ? (
                  <>
                    <button style={styles.cancelButton} onClick={cancelEditing}>
                      Cancel
                    </button>
                    <button
                      style={styles.saveButton}
                      onClick={handleUpdateProfile}
                      disabled={!newProfileName.trim()}
                    >
                      Save
                    </button>
                  </>
                ) : (
                  <button
                    style={styles.createButton}
                    onClick={handleCreateProfile}
                    disabled={!newProfileName.trim()}
                  >
                    Create Profile
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Existing Profiles */}
          <div style={styles.section}>
            <h3 style={styles.sectionTitle}>Your Profiles</h3>
            <div style={styles.profileList}>
              {profiles.map((profile) => (
                <div key={profile.id} style={styles.profileCard}>
                  <div style={styles.profileInfo}>
                    <span style={styles.profileAvatar}>{profile.avatar || '👤'}</span>
                    <div>
                      <div style={styles.profileName}>{profile.name}</div>
                      {profile.id === currentProfile?.id && (
                        <div style={styles.activeBadge}>Active</div>
                      )}
                    </div>
                  </div>
                  <div style={styles.profileActions}>
                    {deleteConfirmId === profile.id ? (
                      <>
                        <button
                          style={styles.confirmDeleteButton}
                          onClick={() => handleDeleteProfile(profile.id)}
                        >
                          Confirm
                        </button>
                        <button
                          style={styles.cancelDeleteButton}
                          onClick={() => setDeleteConfirmId(null)}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          style={styles.editButton}
                          onClick={() => startEditing(profile)}
                        >
                          Edit
                        </button>
                        {profiles.length > 1 && (
                          <button
                            style={styles.deleteButton}
                            onClick={() => handleDeleteProfile(profile.id)}
                          >
                            Delete
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(45, 37, 32, 0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
    padding: theme.spacing.md,
  },
  modal: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.lg,
    maxWidth: '500px',
    width: '100%',
    maxHeight: '80vh',
    display: 'flex',
    flexDirection: 'column',
    boxShadow: theme.shadows.lg,
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    borderBottom: `1px solid ${theme.colors.border.default}`,
  },
  title: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: 0,
  },
  closeButton: {
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
    border: 'none',
    borderRadius: theme.borderRadius.sm,
    cursor: 'pointer',
    fontSize: '20px',
    color: theme.colors.text.secondary,
    transition: `color ${theme.animations.standard}`,
  },
  content: {
    flex: 1,
    overflowY: 'auto',
    padding: theme.spacing.md,
  },
  section: {
    marginBottom: theme.spacing.xl,
  },
  sectionTitle: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
    margin: `0 0 ${theme.spacing.md} 0`,
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  },
  avatarSelector: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
  },
  label: {
    fontSize: theme.typography.fontSize.bodySmall,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.secondary,
  },
  avatarGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: theme.spacing.sm,
  },
  avatarOption: {
    width: '48px',
    height: '48px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    backgroundColor: theme.colors.background.primary,
    border: `1px solid rgba(201, 197, 188, 0.4)`,
    borderRadius: theme.borderRadius.md,
    cursor: 'pointer',
    transition: `all ${theme.animations.standard}`,
  },
  avatarOptionActive: {
    borderColor: theme.colors.primary.softTerracotta,
    backgroundColor: theme.colors.background.elevated,
  },
  nameInput: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
  },
  input: {
    padding: `${theme.spacing.sm} ${theme.spacing.md}`,
    fontSize: theme.typography.fontSize.body,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    color: theme.colors.text.primary,
    backgroundColor: theme.colors.background.white,
    outline: 'none',
    transition: `border-color ${theme.animations.standard}`,
  },
  formActions: {
    display: 'flex',
    gap: theme.spacing.sm,
    justifyContent: 'flex-end',
  },
  createButton: {
    padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
    backgroundColor: theme.colors.primary.softTerracotta,
    color: theme.colors.background.elevated,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.medium,
    cursor: 'pointer',
    transition: `opacity ${theme.animations.standard}`,
  },
  saveButton: {
    padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
    backgroundColor: theme.colors.primary.softTerracotta,
    color: theme.colors.background.elevated,
    border: 'none',
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.medium,
    cursor: 'pointer',
    transition: `opacity ${theme.animations.standard}`,
  },
  cancelButton: {
    padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
    backgroundColor: 'transparent',
    color: theme.colors.text.secondary,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.md,
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.medium,
    cursor: 'pointer',
  },
  profileList: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
  },
  profileCard: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing.md,
    backgroundColor: theme.colors.background.primary,
    borderRadius: theme.borderRadius.md,
    border: `1px solid ${theme.colors.border.default}`,
  },
  profileInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  profileAvatar: {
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
  },
  profileName: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.text.primary,
  },
  activeBadge: {
    fontSize: theme.typography.fontSize.caption,
    color: theme.colors.primary.softTerracotta,
    marginTop: theme.spacing.xs,
  },
  profileActions: {
    display: 'flex',
    gap: theme.spacing.sm,
  },
  editButton: {
    padding: `${theme.spacing.xs} ${theme.spacing.md}`,
    backgroundColor: 'transparent',
    color: theme.colors.text.secondary,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.sm,
    fontSize: theme.typography.fontSize.bodySmall,
    cursor: 'pointer',
  },
  deleteButton: {
    padding: `${theme.spacing.xs} ${theme.spacing.md}`,
    backgroundColor: 'transparent',
    color: theme.colors.ui.error,
    border: `1px solid ${theme.colors.ui.error}`,
    borderRadius: theme.borderRadius.sm,
    fontSize: theme.typography.fontSize.bodySmall,
    cursor: 'pointer',
  },
  confirmDeleteButton: {
    padding: `${theme.spacing.xs} ${theme.spacing.md}`,
    backgroundColor: theme.colors.ui.error,
    color: theme.colors.background.white,
    border: 'none',
    borderRadius: theme.borderRadius.sm,
    fontSize: theme.typography.fontSize.bodySmall,
    cursor: 'pointer',
  },
  cancelDeleteButton: {
    padding: `${theme.spacing.xs} ${theme.spacing.md}`,
    backgroundColor: 'transparent',
    color: theme.colors.text.secondary,
    border: `1px solid ${theme.colors.border.default}`,
    borderRadius: theme.borderRadius.sm,
    fontSize: theme.typography.fontSize.bodySmall,
    cursor: 'pointer',
  },
};

export default ProfileManager;

