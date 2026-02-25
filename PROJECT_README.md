# 🎵 Spotify Music Genre Clustering System

A complete full-stack application for intelligent music genre segmentation using machine learning and modern web technologies.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## 🎯 Project Overview

This system uses advanced machine learning algorithms to:
- **Cluster** songs into 6 genre-like groups based on audio features
- **Recommend** similar songs using cosine similarity
- **Visualize** music characteristics through interactive dashboards
- **Analyze** audio features across different clusters

## 📋 System Architecture

```
┌─────────────────────────────────────────┐
│       React Frontend (Port 3000)        │
│  - Dashboard                            │
│  - Cluster Visualization                │
│  - Song Recommendations                 │
│  - Features Analysis                    │
└────────────┬────────────────────────────┘
             │ (HTTP/REST)
             ↓
┌─────────────────────────────────────────┐
│     FastAPI Backend (Port 8000)         │
│  - Song Management API                  │
│  - Recommendation Engine                │
│  - Clustering Analysis                  │
│  - Feature Statistics                   │
└────────────┬────────────────────────────┘
             │
             ↓
┌─────────────────────────────────────────┐
│    ML Models (scikit-learn)             │
│  - K-Means Clustering                   │
│  - PCA Dimensionality Reduction         │
│  - Cosine Similarity Search             │
└─────────────────────────────────────────┘
```

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- Node.js 14+
- npm or yarn

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
python main.py
```

API will be available at `http://localhost:8000`

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

App will open at `http://localhost:3000`

## 📁 Project Structure

```
spotify_songs_genre_segmentation/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   └── README.md              # Backend documentation
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/            # Page components
│   │   ├── services/         # API service
│   │   ├── App.js            # Main app component
│   │   └── index.css         # Tailwind styles
│   ├── package.json
│   ├── tailwind.config.js
│   └── README.md             # Frontend documentation
├── app.py                    # Streamlit app (alternative interface)
├── spotify_songs.csv         # Dataset
└── README.md                 # This file
```

## 🎨 Features

### Dashboard
- **Real-time Statistics**: Song count, artists, genres, playlists
- **Audio Features Visualization**: Energy, danceability, valence distribution
- **Cluster Overview**: Distribution across 6 clusters
- **Top Genres**: Most popular genres in dataset

### Cluster Visualization
- **Interactive Cluster Cards**: Click to explore each cluster
- **Cluster Statistics**: Energy, danceability, tempo metrics
- **Feature Analysis**: Compare features across clusters
- **Genre Breakdown**: Top genres per cluster

### Song Recommendations
- **Smart Search**: Find songs by name or artist
- **Similarity Scoring**: See match percentage with original song
- **Feature Comparison**: Detailed audio feature comparison
- **Customizable Results**: Adjust number of recommendations

### Features Analysis
- **Feature Selection**: Analyze individual audio features
- **Cluster Comparison**: Compare features across 6 clusters
- **Statistical Insights**: Min, max, mean, std deviation
- **Interactive Visualization**: Feature heatmaps and bar charts

## 🔬 Machine Learning

### Algorithms Used

1. **K-Means Clustering**
   - 6 clusters representing different genre profiles
   - Based on 9 audio features
   - Random state: 42 for reproducibility

2. **Principal Component Analysis (PCA)**
   - 2-component reduction for visualization
   - Captures cluster separation
   - Enables 2D scatter plot visualization

3. **Cosine Similarity**
   - Measures similarity between song audio features
   - Recommends most similar songs
   - Normalized feature space

### Audio Features

- **Danceability**: 0.0-1.0 (suitability for dancing)
- **Energy**: 0.0-1.0 (intensity and activity)
- **Key**: 0-11 (pitch)
- **Loudness**: dB (overall loudness)
- **Speechiness**: 0.0-1.0 (presence of words)
- **Acousticness**: 0.0-1.0 (acoustic vs electronic)
- **Liveness**: 0.0-1.0 (live performance indicators)
- **Valence**: 0.0-1.0 (musical positiveness)
- **Tempo**: BPM (beats per minute)

## 🛠 Technology Stack

### Backend
- **Framework**: FastAPI 0.104.1
- **Server**: Uvicorn
- **ML Libraries**: scikit-learn, pandas, numpy
- **API**: REST with CORS support

### Frontend
- **Framework**: React 18.2.0
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Animations**: Framer Motion

### Alternative Interface
- **Streamlit**: Interactive Python web app

## 📊 API Endpoints

### Songs
```
GET /api/songs/all?limit=100
GET /api/songs/search?q=query&limit=20
GET /api/songs/{song_id}
```

### Recommendations
```
GET /api/recommendations/{song_id}?n=5
```

### Clusters
```
GET /api/clusters/all
GET /api/clusters/{cluster_id}
```

### Features & Stats
```
GET /api/features/analysis
GET /api/stats/overall
GET /api/visualization/clusters
```

## 🔄 Data Flow

1. **User** searches for a song via React frontend
2. **Frontend** sends request to FastAPI backend
3. **Backend** queries CSV dataset and runs ML models
4. **Response** includes recommendations and statistics
5. **Frontend** displays results with visualizations

## 🎯 Cluster Types

| Cluster | Type | Description |
|---------|------|-------------|
| 0 | 🔥 Dance | High energy, fast tempo, great for dancing |
| 1 | 🌙 Chill | Low energy, acoustic, emotional, relaxing |
| 2 | ⚡ EDM | Electronic, high energy, party vibes |
| 3 | 💔 Emotional | Ballads, introspective, sad themes |
| 4 | 🎸 Live | Live performances, instrumental focus |
| 5 | 🎯 Pop | Balanced energy, catchy, mainstream |

## 📈 Performance

- **Response Time**: <500ms for recommendations
- **Search**: Sub-second for 20+ results
- **Clustering**: Pre-computed on startup
- **Dataset**: Optimized for ~hundreds of thousands of songs

## 🔐 Security

- CORS enabled for cross-origin requests
- Input validation on all endpoints
- Error handling for edge cases
- No sensitive data stored

## 📝 Examples

### Search and Get Recommendations

```bash
# Search for songs
curl http://localhost:8000/api/songs/search?q=beatles

# Get recommendations for a song
curl http://localhost:8000/api/recommendations/1234567890?n=10
```

## 🚦 Status

✅ **Production Ready**
- Complete backend API
- Professional React frontend
- Streamlit alternative interface
- Full documentation

## 📄 License

MIT License - see LICENSE file for details

## 👥 Contributing

Contributions welcome! Please ensure:
- Code follows project style
- Tests pass
- Documentation updated

## 📧 Support

For issues and questions, please check documentation or open an issue.

---

**Made with ❤️ using Python, React, and modern ML techniques**

**Version**: 1.0.0 | **Last Updated**: 2026-02-24
