import React from 'react';
import { useNavigate } from 'react-router-dom';

// Home page with navigation buttons to each section.
const Home: React.FC = () => {
  const navigate = useNavigate();
  const buttons = [
    { path: '/steam', label: 'スチーム' },
    { path: '/latte', label: 'ラテアート' },
    { path: '/record', label: '練習記録' },
    { path: '/videos', label: '参考動画' },
    { path: '/troubleshoot', label: 'トラブルシューティング' },
  ];
  return (
    <div>
      <h2>ホーム</h2>
      <div
        className="grid grid-cols-2"
        style={{ marginTop: '1rem' }}
      >
        {buttons.map((btn) => (
          <button
            key={btn.path}
            onClick={() => navigate(btn.path)}
            style={{
              padding: '1rem',
              fontSize: '1rem',
              borderRadius: '8px',
              border: '1px solid #ddd',
              backgroundColor: '#fff',
              cursor: 'pointer',
            }}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Home;