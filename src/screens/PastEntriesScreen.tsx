import React, { useState, useEffect } from 'react';
import { theme } from '../styles/theme';
import { useProfile } from '../contexts/ProfileContext';
import { getEntriesGroupedByDate } from '../services/entries';
import EntryCard from '../components/entries/EntryCard';
import EntryDetailView from '../components/entries/EntryDetailView';
import type { SavedEntry } from '../types';

const PastEntriesScreen: React.FC = () => {
  const { currentProfile } = useProfile();
  const [selectedEntry, setSelectedEntry] = useState<SavedEntry | null>(null);
  const [groupedEntries, setGroupedEntries] = useState<{
    today: SavedEntry[];
    thisWeek: SavedEntry[];
    thisMonth: SavedEntry[];
    older: SavedEntry[];
  }>({ today: [], thisWeek: [], thisMonth: [], older: [] });

  const loadEntries = () => {
    if (!currentProfile) return;
    const entries = getEntriesGroupedByDate(currentProfile.id);
    setGroupedEntries(entries);
  };

  useEffect(() => {
    if (currentProfile) {
      loadEntries();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentProfile]);

  const handleEntryClick = (entry: SavedEntry) => {
    setSelectedEntry(entry);
  };

  const handleBackToList = () => {
    setSelectedEntry(null);
  };

  const totalEntries = 
    groupedEntries.today.length + 
    groupedEntries.thisWeek.length + 
    groupedEntries.thisMonth.length + 
    groupedEntries.older.length;

  // If an entry is selected, show detail view
  if (selectedEntry) {
    return <EntryDetailView entry={selectedEntry} onBack={handleBackToList} />;
  }

  // List view
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Past Entries</h1>
      </header>

      <div style={styles.content}>
        {totalEntries === 0 ? (
          <div style={styles.emptyState}>
            <span style={styles.icon}>📚</span>
            <p style={styles.emptyText}>Your past entries will appear here</p>
            <p style={styles.emptySubtitle}>
              Browse and search through your journaling history
            </p>
          </div>
        ) : (
          <div style={styles.entriesList}>
            {groupedEntries.today.length > 0 && (
              <div style={styles.group}>
                <h2 style={styles.groupTitle}>Today</h2>
                <div style={styles.groupEntries}>
                  {groupedEntries.today.map(entry => (
                    <EntryCard 
                      key={entry.id} 
                      entry={entry} 
                      onClick={() => handleEntryClick(entry)}
                    />
                  ))}
                </div>
              </div>
            )}

            {groupedEntries.thisWeek.length > 0 && (
              <div style={styles.group}>
                <h2 style={styles.groupTitle}>This Week</h2>
                <div style={styles.groupEntries}>
                  {groupedEntries.thisWeek.map(entry => (
                    <EntryCard 
                      key={entry.id} 
                      entry={entry} 
                      onClick={() => handleEntryClick(entry)}
                    />
                  ))}
                </div>
              </div>
            )}

            {groupedEntries.thisMonth.length > 0 && (
              <div style={styles.group}>
                <h2 style={styles.groupTitle}>This Month</h2>
                <div style={styles.groupEntries}>
                  {groupedEntries.thisMonth.map(entry => (
                    <EntryCard 
                      key={entry.id} 
                      entry={entry} 
                      onClick={() => handleEntryClick(entry)}
                    />
                  ))}
                </div>
              </div>
            )}

            {groupedEntries.older.length > 0 && (
              <div style={styles.group}>
                <h2 style={styles.groupTitle}>Older</h2>
                <div style={styles.groupEntries}>
                  {groupedEntries.older.map(entry => (
                    <EntryCard 
                      key={entry.id} 
                      entry={entry} 
                      onClick={() => handleEntryClick(entry)}
                    />
                  ))}
                </div>
              </div>
            )}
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
  backButton: {
    fontSize: theme.typography.fontSize.body,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.primary.softTerracotta,
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    padding: theme.spacing.sm,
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
  entriesList: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },
  group: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.sm,
  },
  groupTitle: {
    fontSize: theme.typography.fontSize.bodySmall,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.secondary,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    margin: 0,
    padding: `0 ${theme.spacing.xs}`,
  },
  groupEntries: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing.md,
  },
};

export default PastEntriesScreen;
