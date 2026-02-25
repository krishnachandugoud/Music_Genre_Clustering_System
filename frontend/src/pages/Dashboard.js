import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const response = await api.getOverallStats();
        setStats(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load statistics');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <LoadingSpinner />;

  const StatCard = ({ icon: Icon, label, value, trend }) => (
    <div className="stat-card animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white font-bold">
          {label.charAt(0)}
        </div>
        {trend && <span className="text-green-400 text-sm font-semibold">+{trend}%</span>}
      </div>
      <h3 className="text-gray-400 text-sm font-medium mb-1">{label}</h3>
      <p className="text-2xl font-bold text-white">{value.toLocaleString()}</p>
    </div>
  );

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="mb-12">
        <h1 className="section-title">Dashboard</h1>
        <p className="text-gray-400">Welcome to the Spotify Music Genre Clustering System</p>
      </div>

      {/* Stats Grid */}
      {stats ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard icon={0} label="Total Songs" value={stats.total_songs} trend={12} />
              <StatCard icon={1} label="Total Artists" value={stats.total_artists} trend={8} />
              <StatCard icon={2} label="Total Genres" value={stats.total_genres} trend={5} />
              <StatCard icon={3} label="Playlists" value={stats.total_playlists} trend={15} />
          {/* Average Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card p-8">
              <h2 className="subsection-title">Average Audio Features</h2>
              <div className="space-y-4">
                {Object.entries(stats.avg_features).map(([feature, value]) => (
                  <div key={feature} className="flex items-center justify-between">
                    <span className="text-gray-400 capitalize">{feature}</span>
                    <div className="flex items-center gap-3">
                      <div className="w-32 h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-green-600"
                          style={{ width: `${value * 100}%` }}
                        />
                      </div>
                      <span className="text-white font-semibold w-12 text-right">
                        {(value * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cluster Distribution */}
            <div className="card p-8">
              <h2 className="subsection-title">Cluster Distribution</h2>
              <div className="space-y-3">
                {Object.entries(stats.cluster_distribution).map(([cluster, count]) => (
                  <div key={cluster} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                        {cluster}
                      </div>
                      <span className="text-gray-400">Cluster</span>
                    </div>
                    <span className="text-white font-semibold">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Genres */}
          <div className="card p-8">
            <h2 className="subsection-title">Top 10 Genres</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Object.entries(stats.top_genres).slice(0, 10).map(([genre, count]) => (
                <div
                  key={genre}
                  className="bg-gray-700/50 rounded-lg p-4 border border-gray-600 hover:border-green-600 transition"
                >
                  <h3 className="text-white font-semibold mb-2 truncate">{genre}</h3>
                  <p className="text-gray-400 text-sm">{count} songs</p>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-gradient-to-r from-green-600/20 to-green-500/10 border border-green-600/30 rounded-lg p-8">
            <h3 className="text-xl font-bold text-green-300 mb-4">System Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
              <div>
                <p className="text-gray-400 mb-1">Data Processing</p>
                <p className="text-white font-semibold">K-Means Clustering</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Visualization Method</p>
                <p className="text-white font-semibold">PCA (2 Components)</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Similarity Metric</p>
                <p className="text-white font-semibold">Cosine Similarity</p>
              </div>
            </div>
          </div>
        </>
      ) : error ? (
        <div className="alert alert-error">{error}</div>
      ) : null}
    </div>
  );
}

export default Dashboard;
