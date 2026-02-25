import React, { useState, useEffect } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

function FeaturesAnalysis() {
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedFeature, setSelectedFeature] = useState('energy');

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        setLoading(true);
        const response = await api.getFeaturesAnalysis();
        setAnalysis(response.data);
        setError(null);
      } catch (err) {
        setError('Failed to load feature analysis');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchAnalysis();
  }, []);

  if (loading) return <LoadingSpinner />;

  const audioFeatures = [
    'danceability',
    'energy',
    'key',
    'loudness',
    'speechiness',
    'acousticness',
    'liveness',
    'valence',
    'tempo'
  ];

  const getFeatureDescription = (feature) => {
    const descriptions = {
      danceability: 'How suitable a track is for dancing based on rhythm stability and beat strength',
      energy: 'Intensity and activity measured from loud, noisy tracks to calm, quiet tracks',
      key: 'Pitches confidence that the track is in specified key',
      loudness: 'Overall loudness of a track in decibels (dB)',
      speechiness: 'Presence of words in a track (rap, spoken word segments)',
      acousticness: 'Confidence measure whether a track is acoustic',
      liveness: 'Detects presence of audience, indicating live performance',
      valence: 'Musical positiveness (happy/cheerful vs sad/depressed)',
      tempo: 'Overall estimated tempo of a track in beats per minute (BPM)'
    };
    return descriptions[feature] || '';
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="mb-12">
        <h1 className="section-title">Features Analysis</h1>
        <p className="text-gray-400">Deep dive into audio features across clusters</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {analysis ? (
        <>
          {/* Feature Selector */}
          <div className="card p-8">
            <h2 className="subsection-title mb-6">Select Feature to Analyze</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {audioFeatures.map((feature) => (
                <button
                  key={feature}
                  onClick={() => setSelectedFeature(feature)}
                  className={`p-4 rounded-lg transition border font-semibold capitalize ${
                    selectedFeature === feature
                      ? 'bg-green-600 border-green-500 text-white'
                      : 'bg-gray-700/50 border-gray-600 text-gray-300 hover:border-green-600'
                  }`}
                >
                  {feature}
                </button>
              ))}
            </div>
          </div>

          {/* Feature Description */}
          <div className="bg-gradient-to-r from-blue-600/20 to-blue-500/10 border border-blue-600/30 rounded-lg p-6">
            <p className="text-blue-300">{getFeatureDescription(selectedFeature)}</p>
          </div>

          {/* Feature Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(analysis.global_stats[selectedFeature]).map(([stat, value]) => (
              <div key={stat} className="card p-6">
                <p className="text-gray-400 text-sm mb-2 capitalize">{stat}</p>
                <p className="text-2xl font-bold text-green-400">
                  {typeof value === 'number' ? value.toFixed(3) : value}
                </p>
              </div>
            ))}
          </div>

          {/* Cluster Comparison */}
          <div className="card p-8">
            <h2 className="subsection-title mb-6">Feature Values by Cluster</h2>
            <div className="space-y-6">
              {Object.entries(analysis.data).map(([clusterId, features]) => (
                <div key={clusterId} className="space-y-3">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-white font-semibold">
                      Cluster {clusterId}
                    </h3>
                    <span className="text-green-400 text-lg font-bold">
                      {(features[selectedFeature] * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-4 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-green-600 transition-all duration-300"
                      style={{
                        width: `${Math.min(features[selectedFeature] * 100, 100)}%`
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Features Heatmap Style */}
          <div className="card p-8">
            <h2 className="subsection-title mb-6">All Features - Cluster Comparison</h2>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th className="w-24">Cluster</th>
                    {audioFeatures.map((feature) => (
                      <th key={feature} className="text-center capitalize text-xs">
                        {feature.substring(0, 3)}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(analysis.data).map(([clusterId, features]) => (
                    <tr key={clusterId}>
                      <td className="font-bold text-green-400">Cluster {clusterId}</td>
                      {audioFeatures.map((feature) => {
                        const value = features[feature];
                        const percentage = Math.round(value * 100);
                        return (
                          <td key={feature} className="text-center">
                            <div className="relative">
                              <div
                                className="bg-green-600/30 rounded px-2 py-1"
                                style={{
                                  opacity: 0.3 + value * 0.7
                                }}
                              >
                                <span className="text-xs font-semibold text-green-300">
                                  {percentage}
                                </span>
                              </div>
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Raw Data */}
          <div className="card p-8">
            <details className="cursor-pointer">
              <summary className="font-semibold text-white hover:text-green-400 transition">
                📊 View Raw Data
              </summary>
              <div className="mt-6 overflow-x-auto">
                <pre className="bg-gray-900 p-4 rounded-lg text-xs text-gray-300 overflow-x-auto max-h-96">
                  {JSON.stringify(analysis, null, 2)}
                </pre>
              </div>
            </details>
          </div>
        </>
      ) : null}
    </div>
  );
}

export default FeaturesAnalysis;
