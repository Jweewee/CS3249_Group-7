import React, { useState } from 'react';
import TabBar from './components/layout/TabBar';
import JournalScreen from './screens/JournalScreen';
import InsightsScreen from './screens/InsightsScreen';
import GoalsScreen from './screens/GoalsScreen';
import PastEntriesScreen from './screens/PastEntriesScreen';
import SummaryScreen from './components/summary/SummaryScreen';
import { ProfileProvider, useProfile } from './contexts/ProfileContext';
import type { Tab, ConversationSummary, Goal } from './types';
import { addGoals } from './services/goals';
import { theme } from './styles/theme';

function AppContent() {
  const { currentProfile } = useProfile();
  const [activeTab, setActiveTab] = useState<Tab>('journal');
  const [currentSummary, setCurrentSummary] = useState<ConversationSummary | null>(null);

  const handleFinishEntry = async (summary: ConversationSummary) => {
    // Receive the generated summary from JournalScreen
    setCurrentSummary(summary);
  };

  const handleBackFromSummary = () => {
    setCurrentSummary(null);
    setActiveTab('past');
  };

  const handleShareSummary = () => {
    // TODO: Implement native share functionality
    console.log('Share summary');
  };

  const handleSaveGoals = (goals: Goal[]) => {
    if (currentProfile) {
      addGoals(goals, currentProfile.id);
      console.log('✅ Goals saved to profile:', currentProfile.name);
    }
  };

  const renderContent = () => {
    if (currentSummary) {
      return (
        <SummaryScreen
          summary={currentSummary}
          onBack={handleBackFromSummary}
          onShare={handleShareSummary}
          onSaveGoals={handleSaveGoals}
        />
      );
    }

    switch (activeTab) {
      case 'journal':
        return <JournalScreen onFinishEntry={handleFinishEntry} />;
      case 'insights':
        return <InsightsScreen />;
      case 'goals':
        return <GoalsScreen />;
      case 'past':
        return <PastEntriesScreen />;
      default:
        return <JournalScreen onFinishEntry={handleFinishEntry} />;
    }
  };

  return (
    <div className="app-container" style={styles.app}>
      <main style={styles.main}>
        {renderContent()}
      </main>
      {!currentSummary && (
        <TabBar activeTab={activeTab} onTabChange={setActiveTab} />
      )}
    </div>
  );
}

function App() {
  return (
    <ProfileProvider>
      <AppContent />
    </ProfileProvider>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  app: {
    width: '100%',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.colors.background.primary,
  },
  main: {
    flex: 1,
    overflow: 'hidden',
    paddingBottom: theme.dimensions.tabBar.height,
  },
};

export default App;
