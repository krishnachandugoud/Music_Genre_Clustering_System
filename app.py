import streamlit as st
import pandas as pd
import numpy as np
import plotly.express as px
import plotly.graph_objects as go
from sklearn.preprocessing import StandardScaler
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.metrics.pairwise import cosine_similarity

# --------------------------------------------------
# Page Config & Styling
# --------------------------------------------------
st.set_page_config(
    page_title="Music Genre Clustering System",
    layout="wide",
    initial_sidebar_state="expanded",
    menu_items={
        'About': "Spotify Music Genre Clustering & Recommendation System"
    }
)

# Custom CSS for better styling
st.markdown("""
<style>
    .main-header {
        font-size: 3em;
        font-weight: bold;
        background: linear-gradient(45deg, #1DB954, #1ed760);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        margin-bottom: 20px;
    }
    .metric-card {
        background: linear-gradient(135deg, #1DB954, #1ed760);
        padding: 20px;
        border-radius: 10px;
        color: white;
        text-align: center;
    }
    .subheader-custom {
        font-size: 1.5em;
        font-weight: bold;
        margin-top: 30px;
        margin-bottom: 15px;
    }
    .info-box {
        background-color: #f0f2f6;
        padding: 15px;
        border-radius: 10px;
        border-left: 5px solid #1DB954;
    }
</style>
""", unsafe_allow_html=True)

# Title and Description
col1, col2 = st.columns([3, 1])
with col1:
    st.markdown('<h1 class="main-header">Music Genre Clustering System</h1>', unsafe_allow_html=True)
with col2:
    st.markdown("""
    <div class="metric-card" style="height: 70px; display: flex; align-items: center; justify-content: center;">
        <b>Spotify AI</b>
    </div>
    """, unsafe_allow_html=True)

st.markdown('<div class="info-box">This intelligent system automatically groups songs into genre-like clusters using Spotify audio features. Discover hidden music genres and get personalized song recommendations based on audio similarity.</div>', unsafe_allow_html=True)

# --------------------------------------------------
# Load Dataset
# --------------------------------------------------
@st.cache_data
def load_data():
    df = pd.read_csv("spotify_songs.csv")
    df = df.drop_duplicates().dropna()
    return df

df = load_data()

# Display dataset statistics
col1, col2, col3, col4 = st.columns(4)
with col1:
    st.metric("Total Songs", f"{len(df):,}")
with col2:
    st.metric("Total Artists", df['track_artist'].nunique())
with col3:
    st.metric("Genres", df['playlist_genre'].nunique())
with col4:
    st.metric("Playlists", df['playlist_name'].nunique())

st.divider()

# --------------------------------------------------
# Feature Selection & Processing
# --------------------------------------------------
audio_features = [
    'danceability','energy','key','loudness',
    'speechiness','acousticness','liveness','valence','tempo'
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
df['pca1'] = components[:,0]
df['pca2'] = components[:,1]

# --------------------------------------------------
# Create Tabs for Better Navigation
# --------------------------------------------------
tab1, tab2, tab3, tab4 = st.tabs(["Cluster Visualization", "Song Recommendations", "Feature Analysis", "Insights"])

with tab1:
    st.markdown('<p class="subheader-custom">Discovered Music Genre Clusters</p>', unsafe_allow_html=True)
    
    col1, col2 = st.columns([3, 1])
    with col2:
        color_by = st.radio("Color by:", ["Cluster", "Energy"], horizontal=True)
    
    with col1:
        if color_by == "Cluster":
            fig = px.scatter(
                df,
                x="pca1",
                y="pca2",
                color=df['cluster'].astype(str),
                hover_data=['track_name','track_artist','energy','danceability'],
                title="PCA Visualization - 6 Music Genre Clusters",
                color_discrete_sequence=px.colors.qualitative.Set1
            )
        else:
            fig = px.scatter(
                df,
                x="pca1",
                y="pca2",
                color='energy',
                hover_data=['track_name','track_artist'],
                title="PCA Visualization - Colored by Energy Level",
                color_continuous_scale="Viridis"
            )
        
        fig.update_layout(
            hovermode='closest',
            height=500,
            font=dict(size=11)
        )
        st.plotly_chart(fig, use_container_width=True)
    
    # Cluster distribution
    st.markdown("**Cluster Distribution**")
    cluster_dist = df['cluster'].value_counts().sort_index()
    fig_dist = px.bar(
        x=cluster_dist.index.astype(str),
        y=cluster_dist.values,
        labels={'x': 'Cluster', 'y': 'Number of Songs'},
        title="Songs per Cluster",
        color=cluster_dist.index.astype(str),
        color_discrete_sequence=px.colors.qualitative.Set1
    )
    st.plotly_chart(fig_dist, use_container_width=True)

with tab2:
    st.markdown('<p class="subheader-custom">Find Similar Songs</p>', unsafe_allow_html=True)
    
    col1, col2 = st.columns([2, 1])
    
    with col1:
        search = st.text_input("Search by song name or artist", key="search_box")
        filtered_df = df[
            df['track_name'].str.contains(search, case=False, na=False) |
            df['track_artist'].str.contains(search, case=False, na=False)
        ] if search else df.head(100)
        
        selected_song = st.selectbox("Select a Song", filtered_df['track_name'].values, key="song_select")
    
    with col2:
        num_recommendations = st.slider("Number of recommendations:", 3, 15, 5)
    
    # Get song index and recommendations
    try:
        song_index = df[df['track_name']==selected_song].index[0]
        song_data = df.loc[song_index]
        
        # Display selected song info
        st.markdown("**Selected Song:**")
        col_a, col_b, col_c, col_d = st.columns(4)
        with col_a:
            st.metric("Energy", f"{song_data['energy']:.2f}")
        with col_b:
            st.metric("Danceability", f"{song_data['danceability']:.2f}")
        with col_c:
            st.metric("Valence", f"{song_data['valence']:.2f}")
        with col_d:
            st.metric("Cluster", int(song_data['cluster']))
        
        # Calculate similarities
        song_vector = df.loc[song_index, audio_features].values.reshape(1,-1)
        similarities = cosine_similarity(song_vector, df[audio_features].values)[0]
        similar_indices = similarities.argsort()[-(num_recommendations+1):-1][::-1]
        
        # Display recommendations
        st.markdown("**Similar Songs:**")
        recommendations = df.iloc[similar_indices][
            ['track_name','track_artist','playlist_genre','energy','danceability','valence','cluster']
        ].copy()
        recommendations['similarity_score'] = similarities[similar_indices]
        recommendations['similarity_score'] = recommendations['similarity_score'].apply(lambda x: f"{x:.3f}")
        
        st.dataframe(recommendations, use_container_width=True, hide_index=True)
    except:
        st.warning("Please select a valid song.")

with tab3:
    st.markdown('<p class="subheader-custom">Audio Features Analysis per Cluster</p>', unsafe_allow_html=True)
    
    cluster_features = df.groupby('cluster')[audio_features].mean()
    
    col1, col2 = st.columns([2, 1])
    
    with col2:
        feature_to_plot = st.selectbox("Select Feature:", audio_features)
        cluster_to_highlight = st.selectbox("Highlight Cluster:", [None] + list(range(6)))
    
    with col1:
        feature_data = df.groupby('cluster')[feature_to_plot].mean()
        colors = ['#1DB954' if i == cluster_to_highlight else '#b3b3b3' for i in feature_data.index]
        
        fig = go.Figure(data=[
            go.Bar(
                x=[f"Cluster {i}" for i in feature_data.index],
                y=feature_data.values,
                marker=dict(color=colors)
            )
        ])
        fig.update_layout(
            title=f"Average {feature_to_plot.capitalize()} by Cluster",
            yaxis_title=feature_to_plot.capitalize(),
            height=400
        )
        st.plotly_chart(fig, use_container_width=True)
    
    # Heatmap of all features
    st.markdown("**Feature Heatmap - All Clusters**")
    fig_heatmap = px.imshow(
        cluster_features.T,
        labels=dict(x="Cluster", y="Feature"),
        color_continuous_scale="RdYlGn",
        aspect="auto",
        height=500
    )
    st.plotly_chart(fig_heatmap, use_container_width=True)
    
    # Raw data table
    with st.expander("View Raw Cluster Feature Data"):
        st.dataframe(cluster_features.round(3), use_container_width=True)

with tab4:
    st.markdown('<p class="subheader-custom">Cluster Insights & Interpretations</p>', unsafe_allow_html=True)
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.markdown("**Cluster Descriptions**")
        cluster_descriptions = {
            0: "High Energy Dance/Club Music - Fast tempo, high energy, great for dancing",
            1: "Soft Acoustic/Chill - Relaxing, low energy, emotional, acoustic elements",
            2: "EDM & Party Music - Electronic, high energy, perfect for parties",
            3: "Emotional/Lyrical Songs - Ballads, emotional, introspective",
            4: "Live/Instrumental Style - Live performances, instrumental focus",
            5: "Balanced Pop Music - Moderate energy, catchy, mainstream appeal"
        }
        
        for cluster, desc in cluster_descriptions.items():
            count = len(df[df['cluster'] == cluster])
            st.markdown(f"**Cluster {cluster}** ({count} songs)  \n{desc}")
    
    with col2:
        st.markdown("**Top Genres per Cluster**")
        for cluster in range(6):
            cluster_data = df[df['cluster'] == cluster]
            top_genres = cluster_data['playlist_genre'].value_counts().head(3)
            st.markdown(f"**Cluster {cluster}:**")
            for genre, count in top_genres.items():
                st.markdown(f"- {genre}: {count} songs")
    
    st.divider()
    st.markdown("**Overall Dataset Statistics**")
    col_a, col_b, col_c = st.columns(3)
    with col_a:
        st.metric("Average Energy", f"{df['energy'].mean():.3f}")
    with col_b:
        st.metric("Average Danceability", f"{df['danceability'].mean():.3f}")
    with col_c:
        st.metric("Average Valence", f"{df['valence'].mean():.3f}")

# --------------------------------------------------
# Sidebar
# --------------------------------------------------
with st.sidebar:
    st.title("About This System")
    st.info("""
    **Music Genre Clustering System**
    
    Uses advanced ML techniques:
    - **K-Means**: Clusters songs into 6 genres
    - **PCA**: Reduces features for visualization
    - **Cosine Similarity**: Recommends similar songs
    """)
    
    st.divider()
    
    st.subheader("Cluster Types")
    clusters_info = {
        "0": ("High Energy Dance/Club Music",),
        "1": ("Soft Acoustic/Chill",),
        "2": ("EDM & Party Music",),
        "3": ("Emotional/Lyrical Songs",),
        "4": ("Live/Instrumental Style",),
        "5": ("Balanced Pop Music",)
    }
    
    for cluster_id, (name,) in clusters_info.items():
        st.markdown(f"**Cluster {cluster_id}:** {name}")
    
    st.divider()
    
    st.subheader("Features Used")
    for feature in audio_features:
        st.markdown(f"- {feature.capitalize()}")
    
    st.divider()
    st.caption("Powered by Streamlit + Scikit-learn + Plotly")