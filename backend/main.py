import pandas as pd
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.metrics.pairwise import cosine_similarity
from pydantic import BaseModel
from typing import List, Optional
import json

# Initialize FastAPI app
app = FastAPI(title="Spotify Genre Clustering API", version="1.0.0")

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Global variables for cached data
df = None
audio_features = None
scaler = None
kmeans = None
pca = None

@app.on_event("startup")
def load_data():
    """Load and preprocess data on startup"""
    global df, audio_features, scaler, kmeans, pca
    
    # Load data
    df = pd.read_csv("spotify_songs.csv")
    df = df.drop_duplicates().dropna()
    
    audio_features = [
        'danceability', 'energy', 'key', 'loudness',
        'speechiness', 'acousticness', 'liveness',
        'valence', 'tempo'
    ]
    
    # Scaling
    scaler = StandardScaler()
    df[audio_features] = scaler.fit_transform(df[audio_features])
    
    # KMeans Clustering
    kmeans = KMeans(n_clusters=6, random_state=42)
    df['cluster'] = kmeans.fit_predict(df[audio_features])
    
    # PCA for Visualization
    pca = PCA(n_components=2)
    components = pca.fit_transform(df[audio_features])
    df['pca1'] = components[:, 0]
    df['pca2'] = components[:, 1]
    
    print("✅ Data loaded and preprocessed successfully!")

# Pydantic models
class SongResponse(BaseModel):
    track_id: str
    track_name: str
    track_artist: str
    playlist_genre: str
    cluster: int
    energy: float
    danceability: float
    valence: float
    pca1: float
    pca2: float

class ClusterInfo(BaseModel):
    cluster_id: int
    song_count: int
    avg_energy: float
    avg_danceability: float
    avg_valence: float
    top_genres: List[str]

class RecommendationResponse(BaseModel):
    original_song: SongResponse
    recommendations: List[SongResponse]
    average_similarity: float

# API Endpoints

@app.get("/")
def read_root():
    """Root endpoint"""
    return {
        "message": "Spotify Genre Clustering API",
        "version": "1.0.0",
        "endpoints": [
            "/api/songs/all",
            "/api/songs/search",
            "/api/songs/{song_id}",
            "/api/recommendations/{song_id}",
            "/api/clusters/all",
            "/api/clusters/{cluster_id}",
            "/api/features/analysis",
            "/api/stats/overall"
        ]
    }

@app.get("/api/songs/all")
def get_all_songs(limit: int = 100):
    """Get all songs with optional limit"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    songs = df.head(limit)[['track_id', 'track_name', 'track_artist', 'playlist_genre', 
                             'cluster', 'energy', 'danceability', 'valence', 'pca1', 'pca2']]
    return {
        "count": len(songs),
        "songs": songs.to_dict(orient="records")
    }

@app.get("/api/songs/search")
def search_songs(q: str, limit: int = 20):
    """Search songs by name or artist"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    if not q:
        return {"error": "Query parameter required"}
    
    filtered_df = df[
        df['track_name'].str.contains(q, case=False, na=False) |
        df['track_artist'].str.contains(q, case=False, na=False)
    ].head(limit)
    
    return {
        "query": q,
        "count": len(filtered_df),
        "songs": filtered_df[['track_id', 'track_name', 'track_artist', 'playlist_genre', 
                              'cluster', 'energy', 'danceability', 'valence']].to_dict(orient="records")
    }

@app.get("/api/songs/{song_id}")
def get_song_details(song_id: str):
    """Get detailed information about a specific song"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    song = df[df['track_id'] == song_id]
    if song.empty:
        raise HTTPException(status_code=404, detail="Song not found")
    
    song_data = song.iloc[0]
    return {
        "track_id": song_data['track_id'],
        "track_name": song_data['track_name'],
        "track_artist": song_data['track_artist'],
        "playlist_genre": song_data['playlist_genre'],
        "playlist_subgenre": song_data.get('playlist_subgenre', 'N/A'),
        "cluster": int(song_data['cluster']),
        "energy": float(song_data['energy']),
        "danceability": float(song_data['danceability']),
        "valence": float(song_data['valence']),
        "acousticness": float(song_data['acousticness']),
        "liveness": float(song_data['liveness']),
        "speechiness": float(song_data['speechiness']),
        "tempo": float(song_data['tempo'])
    }

@app.get("/api/recommendations/{song_id}")
def get_recommendations(song_id: str, n: int = 5):
    """Get song recommendations based on cosine similarity"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    song_data = df[df['track_id'] == song_id]
    if song_data.empty:
        raise HTTPException(status_code=404, detail="Song not found")
    
    song_index = song_data.index[0]
    song_vector = df.loc[song_index, audio_features].values.reshape(1, -1)
    
    similarities = cosine_similarity(song_vector, df[audio_features].values)[0]
    similar_indices = similarities.argsort()[-(n+1):-1][::-1]
    
    recommendations = df.iloc[similar_indices][
        ['track_id', 'track_name', 'track_artist', 'playlist_genre', 
         'cluster', 'energy', 'danceability', 'valence']
    ].copy()
    
    recommendations['similarity_score'] = similarities[similar_indices]
    
    return {
        "original_song": {
            "track_id": song_data.iloc[0]['track_id'],
            "track_name": song_data.iloc[0]['track_name'],
            "track_artist": song_data.iloc[0]['track_artist'],
            "cluster": int(song_data.iloc[0]['cluster'])
        },
        "recommendations": recommendations.to_dict(orient="records"),
        "average_similarity": float(similarities[similar_indices].mean())
    }

@app.get("/api/clusters/all")
def get_all_clusters():
    """Get information about all clusters"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    clusters = []
    for cluster_id in range(6):
        cluster_data = df[df['cluster'] == cluster_id]
        
        clusters.append({
            "cluster_id": cluster_id,
            "song_count": len(cluster_data),
            "avg_energy": float(cluster_data['energy'].mean()),
            "avg_danceability": float(cluster_data['danceability'].mean()),
            "avg_valence": float(cluster_data['valence'].mean()),
            "avg_tempo": float(cluster_data['tempo'].mean()),
            "top_genres": cluster_data['playlist_genre'].value_counts().head(5).index.tolist()
        })
    
    return {"clusters": clusters}

@app.get("/api/clusters/{cluster_id}")
def get_cluster_details(cluster_id: int):
    """Get detailed information about a specific cluster"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    if cluster_id < 0 or cluster_id > 5:
        raise HTTPException(status_code=404, detail="Cluster not found")
    
    cluster_data = df[df['cluster'] == cluster_id]
    
    return {
        "cluster_id": cluster_id,
        "song_count": len(cluster_data),
        "songs": cluster_data[['track_id', 'track_name', 'track_artist', 'energy', 
                                'danceability', 'valence']].head(10).to_dict(orient="records"),
        "statistics": {
            "avg_energy": float(cluster_data['energy'].mean()),
            "avg_danceability": float(cluster_data['danceability'].mean()),
            "avg_valence": float(cluster_data['valence'].mean()),
            "avg_tempo": float(cluster_data['tempo'].mean()),
            "avg_acousticness": float(cluster_data['acousticness'].mean()),
        },
        "top_genres": cluster_data['playlist_genre'].value_counts().head(10).to_dict(),
        "top_artists": cluster_data['track_artist'].value_counts().head(10).to_dict()
    }

@app.get("/api/features/analysis")
def get_features_analysis():
    """Get feature analysis across all clusters"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    cluster_features = df.groupby('cluster')[audio_features].mean()
    
    return {
        "features": audio_features,
        "data": cluster_features.to_dict(orient="index"),
        "global_stats": {
            feature: {
                "mean": float(df[feature].mean()),
                "std": float(df[feature].std()),
                "min": float(df[feature].min()),
                "max": float(df[feature].max())
            }
            for feature in audio_features
        }
    }

@app.get("/api/stats/overall")
def get_overall_stats():
    """Get overall dataset statistics"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    return {
        "total_songs": len(df),
        "total_artists": df['track_artist'].nunique(),
        "total_genres": df['playlist_genre'].nunique(),
        "total_playlists": df['playlist_name'].nunique(),
        "avg_features": {
            "energy": float(df['energy'].mean()),
            "danceability": float(df['danceability'].mean()),
            "valence": float(df['valence'].mean()),
            "acousticness": float(df['acousticness'].mean()),
            "tempo": float(df['tempo'].mean())
        },
        "cluster_distribution": df['cluster'].value_counts().sort_index().to_dict(),
        "top_genres": df['playlist_genre'].value_counts().head(10).to_dict()
    }

@app.get("/api/visualization/clusters")
def get_visualization_data():
    """Get PCA visualization data for frontend"""
    if df is None:
        raise HTTPException(status_code=500, detail="Data not loaded")
    
    viz_data = df[['pca1', 'pca2', 'cluster', 'track_name', 'track_artist', 
                    'energy', 'danceability']].head(1000)
    
    return {
        "points": viz_data.to_dict(orient="records"),
        "explained_variance": {
            "pc1": float(pca.explained_variance_ratio_[0]),
            "pc2": float(pca.explained_variance_ratio_[1])
        }
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
