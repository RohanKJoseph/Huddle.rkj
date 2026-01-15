import './index.css';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CreateNew from './pages/createNewPage';
import HomePage from './pages/homePage';

 
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-new" element={<CreateNew />} />
      </Routes>
    </Router>
  );
}

export default App;