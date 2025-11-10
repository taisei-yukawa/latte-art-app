import React, { useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import VideoCard from '../components/VideoCard';

// Type for favorite video items
interface FavoriteVideo {
  id: string;
  title: string;
  url: string;
}

const Videos: React.FC = () => {
  const [favorites, setFavorites] = useLocalStorage<FavoriteVideo[]>(
    'favoriteVideos',
    []
  );
  const [videoUrl, setVideoUrl] = useState('');
  const [videoTitle, setVideoTitle] = useState('');

  // Convert various YouTube URL formats into an embeddable URL
  const toEmbedUrl = (url: string) => {
    try {
      const u = new URL(url);
      let videoId = '';
      if (u.hostname.includes('youtu.be')) {
        videoId = u.pathname.slice(1);
      } else if (u.hostname.includes('youtube.com')) {
        videoId = u.searchParams.get('v') || '';
      }
      return videoId
        ? `https://www.youtube.com/embed/${videoId}`
        : '';
    } catch {
      return '';
    }
  };

  const handleAdd = () => {
    const embedUrl = toEmbedUrl(videoUrl.trim());
    if (!embedUrl || !videoTitle.trim()) return;
    const newVideo: FavoriteVideo = {
      id: Date.now().toString(),
      title: videoTitle.trim(),
      url: embedUrl,
    };
    setFavorites([...favorites, newVideo]);
    setVideoUrl('');
    setVideoTitle('');
  };

  const removeFavorite = (id: string) => {
    setFavorites(favorites.filter((video) => video.id !== id));
  };

  return (
    <div>
      <h2>参考動画</h2>
      {/* Form to add new video */}
      <div
        style={{
          border: '1px solid #ddd',
          borderRadius: '8px',
          padding: '1rem',
          backgroundColor: '#fff',
          marginBottom: '2rem',
        }}
      >
        <h3>お気に入り動画を追加</h3>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>
            YouTube URL:
            <input
              type="url"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
              placeholder="https://www.youtube.com/watch?v=..."
            />
          </label>
        </div>
        <div style={{ marginBottom: '0.5rem' }}>
          <label>
            タイトル:
            <input
              type="text"
              value={videoTitle}
              onChange={(e) => setVideoTitle(e.target.value)}
              style={{ width: '100%', padding: '0.5rem', marginTop: '0.25rem' }}
              placeholder="動画のタイトル"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={handleAdd}
          style={{ backgroundColor: '#007aff', color: '#fff', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer' }}
        >
          追加
        </button>
      </div>
      {/* Favorite video list */}
      <div className="grid grid-cols-2" style={{ gap: '1rem' }}>
        {favorites.length === 0 && <p>お気に入り動画がありません。</p>}
        {favorites.map((video) => (
          <VideoCard
            key={video.id}
            id={video.id}
            title={video.title}
            url={video.url}
            onRemove={removeFavorite}
          />
        ))}
      </div>
    </div>
  );
};

export default Videos;