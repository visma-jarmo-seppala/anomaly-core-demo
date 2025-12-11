import { useMemo, useState } from 'react';
import { Container, Theme } from './settings/types';
import { NetVisorDashboard } from './components/generated/NetVisorDashboard';
import { ReviewQueueInterface } from './components/generated/ReviewQueueInterface';
// %IMPORT_STATEMENT

let theme: Theme = 'light';
// only use 'centered' container for standalone components, never for full page apps or websites.
let container: Container = 'none';

function App() {
  const [currentView, setCurrentView] = useState<'dashboard' | 'anomalies'>('dashboard');

  function setTheme(theme: Theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  setTheme(theme);

  const generatedComponent = useMemo(() => {
    // THIS IS WHERE THE TOP LEVEL GENRATED COMPONENT WILL BE RETURNED!
    if (currentView === 'anomalies') {
      return <ReviewQueueInterface onNavigateHome={() => setCurrentView('dashboard')} />;
    }
    return <NetVisorDashboard onNavigateToAnomalies={() => setCurrentView('anomalies')} />; // %EXPORT_STATEMENT%
  }, [currentView]);

  if (container === 'centered') {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center">
        {generatedComponent}
      </div>
    );
  } else {
    return generatedComponent;
  }
}

export default App;