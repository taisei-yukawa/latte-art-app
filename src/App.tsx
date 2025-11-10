import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';

// Page components
import Home from './pages/Home';
import Steam from './pages/Steam';
import LatteArt from './pages/LatteArt';
import Record from './pages/Record';
import Videos from './pages/Videos';
import Troubleshoot from './pages/Troubleshoot';

// The top-level component that defines the overall layout and routing.
const App: React.FC = () => {
  return (
    <div className="app-container">
      <Header />
      <main className="content" style={{ padding: '1rem', flex: '1 0 auto' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/steam" element={<Steam />} />
          <Route path="/latte" element={<LatteArt />} />
          <Route path="/record" element={<Record />} />
          <Route path="/videos" element={<Videos />} />
          <Route path="/troubleshoot" element={<Troubleshoot />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default App;