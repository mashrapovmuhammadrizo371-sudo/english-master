import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import Snowfall from './Snowfall.jsx';
import './style.css';
import './mobile-header.css';
import './brand.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <>
      <Snowfall />
      <App />
    </>
  </React.StrictMode>
);
