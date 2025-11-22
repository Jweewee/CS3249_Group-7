import React from 'react';
import { theme } from '../../styles/theme';
import type { Tab } from '../../types';

interface TabBarProps {
  activeTab: Tab;
  onTabChange: (tab: Tab) => void;
}

const tabs: { id: Tab; icon: string; label: string }[] = [
  { id: 'journal', icon: '📝', label: 'Journal' },
  { id: 'insights', icon: '💡', label: 'Insights' },
  { id: 'goals', icon: '🎯', label: 'Goals' },
  { id: 'past', icon: '📚', label: 'Past' },
];

const TabBar: React.FC<TabBarProps> = ({ activeTab, onTabChange }) => {
  return (
    <nav style={styles.tabBar} role="tablist">
      {tabs.map((tab, index) => (
        <React.Fragment key={tab.id}>
          <button
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-label={`${tab.label} tab`}
            style={{
              ...styles.tab,
              color: activeTab === tab.id ? theme.colors.primary.softTerracotta : theme.colors.text.tertiary,
            }}
            onClick={() => onTabChange(tab.id)}
          >
            <span style={styles.tabIcon}>{tab.icon}</span>
            <span style={styles.tabLabel}>{tab.label}</span>
          </button>
          {index < tabs.length - 1 && <div style={styles.divider} />}
        </React.Fragment>
      ))}
    </nav>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  tabBar: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: theme.dimensions.tabBar.height,
    backgroundColor: theme.colors.background.elevated,
    borderTop: `1px solid ${theme.colors.border.default}`,
    boxShadow: '0 -2px 8px rgba(45, 37, 32, 0.06)',
    display: 'flex',
    justifyContent: 'space-around',
    alignItems: 'center',
    zIndex: 100,
    maxWidth: '428px',
    margin: '0 auto',
  },
  tab: {
    flex: 1,
    height: '100%',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.xs,
    cursor: 'pointer',
    transition: `color ${theme.animations.standard}`,
    border: 'none',
    background: 'none',
  },
  tabIcon: {
    fontSize: '24px',
    lineHeight: 1,
  },
  tabLabel: {
    fontSize: '11px',
    fontWeight: theme.typography.fontWeight.medium,
  },
  divider: {
    width: '1px',
    height: '60%',
    backgroundColor: theme.colors.border.default,
    opacity: 0.5,
  },
};

export default TabBar;
