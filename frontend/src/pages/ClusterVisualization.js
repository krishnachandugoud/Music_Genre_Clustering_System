import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

function ClusterVisualization() {
  const [clusters, setClusters] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCluster, setSelectedCluster] = useState(null);

  useEffect(() => {
    const fetchClusters = async () => {
      try {
        setLoading(true);
        const response = await api.getAllClusters();
        setClusters(response.data.clusters);
        setSelectedCluster(response.data.clusters[0]?.cluster_id);
        setError(null);
      } catch (err) {
        setError('Failed to load cluster data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchClusters();
  }, []);

  const clusterDescriptions = {
    0: 'High Energy Dance/Club Music - Fast tempo, high energy, great for dancing',
    1: 'Soft Acoustic/Chill - Relaxing, low energy, emotional, acoustic elements',
    2: 'EDM & Party Music - Electronic, high energy, perfect for parties',
    3: 'Emotional/Lyrical Songs - Ballads, emotional, introspective',
    4: 'Live/Instrumental Style - Live performances, instrumental focus',
    5: 'Balanced Pop Music - Moderate energy, catchy, mainstream appeal'
  };

  if (loading) return <LoadingSpinner />;

  const currentCluster = clusters?.find(c => c.cluster_id === selectedCluster);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="mb-12">
        <h1 className="section-title">Cluster Visualization</h1>
        <p className="text-gray-400">Explore music genre clusters by audio characteristics</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {clusters ? (
        <>
          {/* Cluster Overview Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clusters.map((cluster) => (
              <div
                key={cluster.cluster_id}
                onClick={() => setSelectedCluster(cluster.cluster_id)}
                className={`card p-6 cursor-pointer transition-all ${
                  selectedCluster === cluster.cluster_id
                    ? 'border-green-500 bg-green-600/10 shadow-lg shadow-green-500/20'
                    : 'hover:border-green-600/50'
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-lg flex items-center justify-center text-white text-xl font-bold">
                    {cluster.cluster_id}
                  </div>
                  <span className="badge badge-primary">{cluster.song_count} songs</span>
                </div>

                <h3 className="text-white font-semibold mb-2">
                  {clusterDescriptions[cluster.cluster_id]?.split(' - ')[0]}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {clusterDescriptions[cluster.cluster_id]?.split(' - ')[1]}
                </p>

                {/* Mini Stats */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-gray-300">
                    <span>Energy</span>
                    <span className="font-semibold">{(cluster.avg_energy * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Danceability</span>
                    <span className="font-semibold">{(cluster.avg_danceability * 100).toFixed(0)}%</span>
                  </div>
                  <div className="flex justify-between text-gray-300">
                    <span>Valence</span>
                    <span className="font-semibold">{(cluster.avg_valence * 100).toFixed(0)}%</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Detailed Cluster Info */}
          {currentCluster && (
            <div className="card p-8 animate-fade-in">
              <h2 className="subsection-title mb-6">
                Cluster {currentCluster.cluster_id} - Detailed Analysis
              </h2>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Songs</p>
                  <p className="text-2xl font-bold text-green-400">{currentCluster.song_count}</p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Avg Energy</p>
                  <p className="text-2xl font-bold text-green-400">
                    {(currentCluster.avg_energy * 100).toFixed(0)}%
                  </p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Avg Tempo</p>
                  <p className="text-2xl font-bold text-green-400">
                    {currentCluster.avg_tempo.toFixed(0)} BPM
                  </p>
                </div>
                <div className="bg-gray-700/50 rounded-lg p-4">
                  <p className="text-gray-400 text-sm mb-1">Avg Valence</p>
                  <p className="text-2xl font-bold text-green-400">
                    {(currentCluster.avg_valence * 100).toFixed(0)}%
                  </p>
                </div>
              </div>

              {/* Feature Bars */}
              <div className="space-y-4 mb-8">
                {[
                  { label: 'Energy', value: currentCluster.avg_energy },
                  { label: 'Danceability', value: currentCluster.avg_danceability },
                  { label: 'Valence', value: currentCluster.avg_valence },
                  { label: 'Acousticness', value: currentCluster.avg_acousticness }
                ].map(({ label, value }) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-300 font-medium">{label}</span>
                      <span className="text-white font-semibold">{(value * 100).toFixed(0)}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-green-500 to-green-600"
                        style={{ width: `${value * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Top Genres */}
              <div className="pt-8 border-t border-gray-700">
                <h3 className="font-semibold text-white mb-4">Top Genres in This Cluster</h3>
                <div className="flex flex-wrap gap-3">
                  {Object.entries(currentCluster.top_genres).map(([genre, count]) => (
                    <div key={genre} className="badge badge-secondary">
                      {genre} <span className="ml-2 opacity-70">({count})</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </>
      ) : null}
    </div>
  );
}

export default ClusterVisualization;
