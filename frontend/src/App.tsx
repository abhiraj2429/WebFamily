import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CategoryPage from './pages/CategoryPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/travel" element={<CategoryPage />} />
          <Route path="/food" element={<CategoryPage />} />
          <Route path="/play" element={<CategoryPage />} />
          <Route path="/memories" element={<CategoryPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;