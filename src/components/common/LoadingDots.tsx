import React from 'react';
import { theme } from '../../styles/theme';

const LoadingDots: React.FC = () => {
  return (
    <div style={styles.container}>
      <span style={{ ...styles.dot, animationDelay: '0ms' }}>•</span>
      <span style={{ ...styles.dot, animationDelay: '200ms' }}>•</span>
      <span style={{ ...styles.dot, animationDelay: '400ms' }}>•</span>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: 'flex',
    gap: '4px',
    alignItems: 'center',
    padding: `${theme.spacing.sm} 0`,
  },
  dot: {
    fontSize: '20px',
    color: theme.colors.text.tertiary,
    animation: 'fade 1s ease-in-out infinite',
    lineHeight: 1,
  },
};

export default LoadingDots;
