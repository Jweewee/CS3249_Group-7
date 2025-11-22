// Cast of Characters Component
// Word cloud visualization of people mentioned in journal entries

import React from 'react';
import { theme } from '../../styles/theme';
import type { CharacterData } from '../../services/insights';

interface CastOfCharactersProps {
  characters: CharacterData[];
}

const CastOfCharacters: React.FC<CastOfCharactersProps> = ({ characters }) => {
  if (characters.length === 0) {
    return (
      <div style={styles.emptyState}>
        <p style={styles.emptyText}>No people mentioned yet</p>
      </div>
    );
  }

  // Get max count for font sizing
  const maxCount = Math.max(...characters.map(c => c.count));
  
  // Function to calculate font size based on frequency
  const getFontSize = (count: number): number => {
    const minSize = 14;
    const maxSize = 32;
    return minSize + ((count / maxCount) * (maxSize - minSize));
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Cast of Characters</h2>
      
      <div style={styles.cloudContainer}>
        {characters.map((character, index) => (
          <div 
            key={index} 
            style={{
              ...styles.characterName,
              fontSize: `${getFontSize(character.count)}px`,
            }}
          >
            {character.name}
            <span style={styles.count}>{character.count}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    backgroundColor: theme.colors.background.white,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    border: `1px solid ${theme.colors.border.default}`,
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.fontSize.h3,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    margin: `0 0 ${theme.spacing.md} 0`,
  },
  cloudContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.md,
    minHeight: '100px',
  },
  characterName: {
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.text.primary,
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: theme.spacing.xs,
    transition: 'all 0.2s ease',
  },
  count: {
    fontSize: theme.typography.fontSize.caption,
    fontWeight: theme.typography.fontWeight.normal,
    color: theme.colors.text.tertiary,
  },
  emptyState: {
    padding: theme.spacing.xl,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: theme.typography.fontSize.bodySmall,
    color: theme.colors.text.tertiary,
    margin: 0,
  },
};

export default CastOfCharacters;


