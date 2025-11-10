import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

// Navigation items with their labels and routes
const navItems = [
  { path: '/', label: 'ホーム' },
  { path: '/steam', label: 'スチーム' },
  { path: '/latte', label: 'ラテアート' },
  { path: '/record', label: '練習記録' },
  { path: '/videos', label: '参考動画' },
  { path: '/troubleshoot', label: 'トラブルシューティング' },
];

const Header: React.FC = () => {
  const location = useLocation();
  return (
    <header className="header">
      <div className="header-inner">
        <h1 className="logo">ラテアート練習</h1>
        <nav className="nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={
                location.pathname === item.path ? 'nav-link active' : 'nav-link'
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;