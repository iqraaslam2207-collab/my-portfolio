import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import App from './App';
import { SiteProvider } from './context/SiteContext';
import HashLinks from './lib/HashLinks';
import './styles.css';
import './site.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      {/* reducedMotion="user" turns animations off for people who ask for less motion */}
      <MotionConfig reducedMotion="user">
        <SiteProvider>
          <App />
          <HashLinks />
        </SiteProvider>
      </MotionConfig>
    </BrowserRouter>
  </React.StrictMode>
);
