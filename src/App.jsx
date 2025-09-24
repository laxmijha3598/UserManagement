import React from 'react';
import { UserDashboard } from './features/users/UserDashboard';

function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <h1>User Management Dashboard</h1>
      </header>
      <main className="app-main">
        <UserDashboard />
      </main>
      <footer className="app-footer">JSONPlaceholder Demo</footer>
    </div>
  );
}

export default App;


