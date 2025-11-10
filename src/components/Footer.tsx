import React from 'react';
import './Footer.css';

// Simple footer component with copyright
const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <small>&copy; {new Date().getFullYear()} ラテアート練習アプリ</small>
      </div>
    </footer>
  );
};

export default Footer;