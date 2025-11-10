import React from 'react';

interface VideoCardProps {
  id: string;
  title: string;
  url: string;
  onRemove?: (id: string) => void;
}

/**
 * Renders a YouTube video in an iframe and displays its title.
 * Optionally provides a remove button when onRemove is passed.
 */
const VideoCard: React.FC<VideoCardProps> = ({ id, title, url, onRemove }) => {
  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        overflow: 'hidden',
        backgroundColor: '#fff',
      }}
    >
      <div style={{ position: 'relative', paddingTop: '56.25%' }}>
        <iframe
          src={url}
          title={title}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            border: 0,
          }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
      <div style={{ padding: '0.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h4 style={{ margin: '0', fontSize: '1rem' }}>{title}</h4>
          {onRemove && (
            <button
              type="button"
              onClick={() => onRemove(id)}
              style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: '#d00' }}
              aria-label="remove favorite"
            >
              ×
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default VideoCard;