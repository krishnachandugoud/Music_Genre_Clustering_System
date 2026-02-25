import React, { useState } from 'react';
import api from '../services/api';
import LoadingSpinner from '../components/LoadingSpinner';

function SongRecommendations() {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [selectedSong, setSelectedSong] = useState(null);
  const [loading, setLoading] = useState(false);
  const [numRecommendations, setNumRecommendations] = useState(5);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      setLoading(true);
      setError(null);
      const response = await api.searchSongs(searchQuery);
      setSearchResults(response.data.songs);
      setRecommendations(null);
    } catch (err) {
      setError('Failed to search songs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectSong = async (song) => {
    try {
      setLoading(true);
      setError(null);
      setSelectedSong(song);
      const response = await api.getRecommendations(song.track_id, numRecommendations);
      setRecommendations(response.data);
    } catch (err) {
      setError('Failed to load recommendations');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="mb-12">
        <h1 className="section-title">Song Recommendations</h1>
        <p className="text-gray-400">Discover similar songs based on audio features</p>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {/* Search Section */}
      <div className="card p-8">
        <form onSubmit={handleSearch} className="space-y-4 mb-6">
          <div className="relative">
            <input
              type="text"
              placeholder="Search by song name or artist..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field pl-4"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Search Songs
          </button>
        </form>

        {loading && !recommendations && <LoadingSpinner />}

        {searchResults && !recommendations && (
          <div className="space-y-2 max-h-96 overflow-y-auto">
            <h3 className="text-sm font-semibold text-gray-300 mb-3">
              Found {searchResults.length} songs
            </h3>
            {searchResults.map((song) => (
              <button
                key={song.track_id}
                onClick={() => handleSelectSong(song)}
                className="w-full text-left p-4 bg-gray-700/50 hover:bg-gray-600/50 rounded-lg transition border border-gray-600 hover:border-green-600"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white font-semibold">{song.track_name}</p>
                    <p className="text-gray-400 text-sm">{song.track_artist}</p>
                    <p className="text-gray-500 text-xs mt-1">{song.playlist_genre}</p>
                  </div>
                  <span className="badge badge-primary">Cluster {song.cluster}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Recommendations Section */}
      {recommendations && selectedSong && (
        <div className="space-y-6 animate-fade-in">
          {/* Original Song */}
          <div className="card p-8 border-green-600/50 bg-green-600/10">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-white mb-1">Original Song</h3>
                <p className="text-gray-400">Selected for recommendation engine</p>
              </div>
            </div>
            <div className="bg-gray-700/50 rounded-lg p-6">
              <p className="text-white font-semibold text-lg">{selectedSong.track_name}</p>
              <p className="text-gray-400 mb-4">{selectedSong.track_artist}</p>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
                <div>
                  <p className="text-gray-400 text-xs mb-1">Energy</p>
                  <p className="text-white font-bold">{(selectedSong.energy * 100).toFixed(0)}%</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Danceability</p>
                  <p className="text-white font-bold">{(selectedSong.danceability * 100).toFixed(0)}%</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Valence</p>
                  <p className="text-white font-bold">{(selectedSong.valence * 100).toFixed(0)}%</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Genre</p>
                  <p className="text-white font-bold">{selectedSong.playlist_genre}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs mb-1">Cluster</p>
                  <p className="text-white font-bold">{selectedSong.cluster}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Settings */}
          <div className="card p-6">
            <label className="text-sm font-semibold text-gray-300 block mb-3">
              Number of recommendations: {numRecommendations}
            </label>
            <input
              type="range"
              min="3"
              max="15"
              value={numRecommendations}
              onChange={(e) => setNumRecommendations(Number(e.target.value))}
              className="w-full"
            />
            <button
              onClick={() => handleSelectSong(selectedSong)}
              className="btn-primary mt-4 w-full"
            >
              Update Recommendations
            </button>
          </div>

          {/* Recommendations List */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="subsection-title">Similar Songs ({recommendations.recommendations.length})</h2>
              <div className="text-sm text-gray-400">
                Avg. Similarity: {(recommendations.average_similarity * 100).toFixed(1)}%
              </div>
            </div>

            {recommendations.recommendations.map((song, index) => (
              <div
                key={song.track_id}
                className="card p-6 hover:bg-gray-700/50 transition"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="inline-flex items-center justify-center w-8 h-8 bg-green-600 rounded-lg font-bold text-sm">
                        #{index + 1}
                      </span>
                      <div>
                        <p className="text-white font-semibold">{song.track_name}</p>
                        <p className="text-gray-400 text-sm">{song.track_artist}</p>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-400">
                      {(song.similarity_score * 100).toFixed(1)}%
                    </div>
                    <p className="text-gray-400 text-xs">Match</p>
                  </div>
                </div>

                {/* Features */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4 pt-4 border-t border-gray-700">
                  <div>
                    <span className="text-gray-400 text-xs">Energy</span>
                    <p className="font-semibold text-white">{(song.energy * 100).toFixed(0)}%</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-xs">Danceability</span>
                    <p className="font-semibold text-white">{(song.danceability * 100).toFixed(0)}%</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-xs">Valence</span>
                    <p className="font-semibold text-white">{(song.valence * 100).toFixed(0)}%</p>
                  </div>
                  <div>
                    <span className="text-gray-400 text-xs">Genre</span>
                    <p className="font-semibold text-white">{song.playlist_genre}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default SongRecommendations;
