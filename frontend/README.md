# Spotify Genre Clustering System - Frontend

Modern React-based web interface for the Spotify Music Genre Clustering & Recommendation System.

## Features

- 🎵 **Dashboard** - Real-time statistics and analytics
- 🎯 **Cluster Visualization** - Interactive cluster exploration
- 🔍 **Song Recommendations** - Discover similar songs
- 📊 **Features Analysis** - Deep-dive feature statistics
- 📱 **Responsive Design** - Works on all devices
- ⚡ **Modern UI** - Built with Tailwind CSS

## Technology Stack

- React 18.2.0
- React Router v6
- Axios (API client)
- Tailwind CSS
- Lucide React (Icons)
- Framer Motion (Animations)

## Installation

```bash
cd frontend
npm install
```

## Development

```bash
npm start
```

The app will open at `http://localhost:3000`

## Building for Production

```bash
npm build
```

## Environment Variables

Create a `.env` file:

```env
REACT_APP_API_URL=http://localhost:8000/api
```

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   └── LoadingSpinner.js
│   ├── pages/
│   │   ├── Dashboard.js
│   │   ├── ClusterVisualization.js
│   │   ├── SongRecommendations.js
│   │   └── FeaturesAnalysis.js
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
└── postcss.config.js
```

## Pages

### Dashboard
Overview statistics and dataset insights
- Total songs, artists, genres count
- Average audio features distribution
- Cluster distribution
- Top genres

### Cluster Visualization
Interactive cluster exploration
- View all 6 genres clusters
- Detailed cluster statistics
- Feature analysis per cluster
- Top genres and artists in cluster

### Song Recommendations
Discover similar songs
- Search songs by name or artist
- Get personalized recommendations
- Similarity scoring
- Customizable recommendation count

### Features Analysis
Deep-dive feature analysis
- Select and analyze individual features
- Cluster comparison charts
- Global statistics
- Feature descriptions and insights

## UI Components

- Navigation bar with tabs
- Interactive cards and metrics
- Progress bars and charts
- Data tables
- Search and filter functionality
- Responsive grid layouts

## Styling

- Dark theme (inspired by Spotify)
- Gradient accents
- Smooth transitions and animations
- Custom scrollbars
- Professional typography

---

**Author**: Spotify AI Clustering System
**Version**: 1.0.0
