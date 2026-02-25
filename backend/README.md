# Spotify Genre Clustering System - Backend API

FastAPI-based REST API for the Spotify Music Genre Clustering & Recommendation System.

## Features

- **Song Management**: Search, retrieve, and manage song data
- **Clustering**: K-Means clustering with 6 genre-based clusters
- **Recommendations**: Cosine similarity-based song recommendations
- **Feature Analysis**: Detailed audio feature statistics per cluster
- **Visualization Support**: PCA-based cluster visualization data

## Technology Stack

- FastAPI 0.104.1
- scikit-learn (K-Means, PCA, Cosine Similarity)
- Pandas & NumPy
- CORS enabled for frontend integration

## Installation

```bash
cd backend
pip install -r requirements.txt
```

## Running the Server

```bash
python main.py
```

The API will be available at `http://localhost:8000`

## API Documentation

- **Interactive Docs**: http://localhost:8000/docs (Swagger UI)
- **Alternative Docs**: http://localhost:8000/redoc (ReDoc)

## API Endpoints

### Songs
- `GET /api/songs/all?limit=100` - Get all songs
- `GET /api/songs/search?q=query&limit=20` - Search songs
- `GET /api/songs/{song_id}` - Get song details

### Recommendations
- `GET /api/recommendations/{song_id}?n=5` - Get similar songs

### Clusters
- `GET /api/clusters/all` - Get all cluster info
- `GET /api/clusters/{cluster_id}` - Get cluster details

### Features
- `GET /api/features/analysis` - Get feature statistics
- `GET /api/stats/overall` - Get overall statistics
- `GET /api/visualization/clusters` - Get visualization data

## Data Source

Uses Spotify songs dataset with audio features:
- danceability, energy, key, loudness
- speechiness, acousticness, liveness
- valence, tempo

---

**Author**: Spotify AI Clustering System
**Version**: 1.0.0
