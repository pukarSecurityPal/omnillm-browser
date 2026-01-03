/**
 * OmniLLM - Root Application Component
 *
 * Sets up routing and provides the main application structure.
 *
 * @see PRD.md Section 8: User Flows
 */

import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Home } from './pages/Home';
import { Settings } from './pages/Settings';
import { History } from './pages/History';
import { Onboarding } from './pages/Onboarding';

export function App() {
  const [isFirstLaunch, setIsFirstLaunch] = useState<boolean | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // TODO [F001]: Check if user has completed onboarding
    const checkFirstLaunch = async () => {
      try {
        // For now, skip onboarding in development
        const hasOnboarded = localStorage.getItem('omnillm:onboarded');
        setIsFirstLaunch(!hasOnboarded);
      } catch (error) {
        console.error('Failed to check onboarding status:', error);
        setIsFirstLaunch(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkFirstLaunch();
  }, []);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading OmniLLM...</p>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Routes>
        {/* Redirect to onboarding on first launch */}
        {isFirstLaunch && (
          <Route path="/" element={<Navigate to="/onboarding" replace />} />
        )}

        {/* Main routes */}
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/history" element={<History />} />
        <Route
          path="/onboarding"
          element={
            <Onboarding
              onComplete={() => {
                localStorage.setItem('omnillm:onboarded', 'true');
                setIsFirstLaunch(false);
              }}
            />
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  );
}
