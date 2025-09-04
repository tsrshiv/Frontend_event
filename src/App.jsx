import React from 'react';
import { useAuth } from './context/AuthContext';
import EventsPage from './pages/EventsPage';
import AuthPage from './pages/AuthPage';

function App() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="bg-gray-50 min-h-screen">
      {isAuthenticated ? <EventsPage /> : <AuthPage />}
    </div>
  );
}

export default App;