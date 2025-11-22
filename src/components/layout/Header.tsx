import React from 'react';
import { theme } from '../../styles/theme';
import ProfileSelector from '../profile/ProfileSelector';

interface HeaderProps {
  onMenuClick: () => void;
  onProfileManage?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuClick, onProfileManage }) => {
  return (
    <header style={styles.header}>
      <div style={styles.brand}>Goldfish</div>
      <div style={styles.rightSection}>
        <ProfileSelector onManageClick={onProfileManage} />
        <button
          style={styles.menuButton}
          onClick={onMenuClick}
          aria-label="View conversation memories"
        >
          <div style={styles.iconContainer}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <line x1="3" y1="6" x2="21" y2="6" strokeWidth="2" strokeLinecap="round" />
              <line x1="3" y1="12" x2="21" y2="12" strokeWidth="2" strokeLinecap="round" />
              <line x1="3" y1="18" x2="21" y2="18" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </button>
      </div>
    </header>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  header: {
    height: theme.dimensions.header.height,
    padding: `0 ${theme.spacing.md}`,
    backgroundColor: theme.colors.primary.warmBeige,
    borderBottom: `1px solid ${theme.colors.border.default}`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  brand: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
  },
  rightSection: {
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  menuButton: {
    width: '40px',
    height: '40px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: theme.colors.text.primary,
    cursor: 'pointer',
    transition: `opacity ${theme.animations.standard}`,
    backgroundColor: 'transparent',
    border: 'none',
    padding: 0,
  },
  iconContainer: {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '32px',
    height: '32px',
    borderRadius: theme.borderRadius.sm,
    border: `1px solid rgba(201, 197, 188, 0.3)`,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: '4px',
  },
};

export default Header;
