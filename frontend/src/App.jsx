import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import AuthModal from './components/AuthModal.jsx';

// Pages
import Home from './pages/Home.jsx';
import Problems from './pages/Problems.jsx';
import CreateProblem from './pages/CreateProblem.jsx';
import Workspace from './pages/Workspace.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import Profile from './pages/Profile.jsx';

function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 flex flex-col selection:bg-brand selection:text-dark-bg">
      <Navbar />
      <AuthModal />
      
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/problems/create" element={<CreateProblem />} />
          <Route path="/problems/:slug" element={<Workspace />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
