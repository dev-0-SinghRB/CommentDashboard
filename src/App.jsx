import React from 'react';
import Navbar from './components/Navbar';
import CommentsDashboard from './components/CommentsDashboard';
import { CommentsProvider } from './context/CommentsContext';
import './App.css';

function App() {
  return (
    <CommentsProvider>
      <div className="min-h-screen bg-gray-100">
        <Navbar />
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <CommentsDashboard />
          </div>
        </main>
      </div>
    </CommentsProvider>
  );
}

export default App;