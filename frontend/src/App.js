import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import Dashboard from './pages/Dashboard';
import ClusterVisualization from './pages/ClusterVisualization';
import SongRecommendations from './pages/SongRecommendations';
import FeaturesAnalysis from './pages/FeaturesAnalysis';
import './index.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-green-600 bg-clip-text text-transparent">
              Spotify Clustering
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-1">
            {[
              { path: '/', label: 'Dashboard' },
              { path: '/clusters', label: 'Clusters' },
              { path: '/recommendations', label: 'Recommendations' },
              { path: '/analysis', label: 'Analysis' }
            ].map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                className={`px-4 py-2 rounded-lg transition ${
                  isActive(path)
                    ? 'bg-green-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-white transition"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {[
              { path: '/', label: 'Dashboard' },
              { path: '/clusters', label: 'Clusters' },
              { path: '/recommendations', label: 'Recommendations' },
              { path: '/analysis', label: 'Analysis' }
            ].map(({ path, label }) => (
              <Link
                key={path}
                to={path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-2 rounded-lg transition ${
                  isActive(path)
                    ? 'bg-green-600 text-white'
                    : 'text-gray-300 hover:bg-gray-700'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-850">
        <Navbar />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clusters" element={<ClusterVisualization />} />
            <Route path="/recommendations" element={<SongRecommendations />} />
            <Route path="/analysis" element={<FeaturesAnalysis />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-700 bg-gray-900 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-green-400 font-bold mb-2">About</h3>
                <p className="text-gray-400 text-sm">
                  Advanced music genre clustering using ML algorithms for smart recommendations.
                </p>
              </div>
              <div>
                <h3 className="text-green-400 font-bold mb-2">Technology</h3>
                <p className="text-gray-400 text-sm">
                  React • FastAPI • Scikit-learn • Plotly
                </p>
              </div>
              <div>
                <h3 className="text-green-400 font-bold mb-2">Status</h3>
                <p className="text-gray-400 text-sm flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                  System Online
                </p>
              </div>
            </div>
            <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-500 text-sm">
              <p>© 2026 Spotify Genre Clustering System. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
