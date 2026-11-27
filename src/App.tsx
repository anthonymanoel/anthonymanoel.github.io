import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { ScrollProgressIndicator } from './components/ScrollProgressIndicator';
import { ThreeCanvas } from './components/ThreeCanvas';
import { LanguageProvider } from './context/LanguageContext';
import { ThreeScrollProvider, useThreeScroll } from './context/ScrollContext';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';

const StaticScrollShell: React.FC = () => {
  const { stageRef } = useThreeScroll();

  return (
    <div className="app-viewport">
      <ThreeCanvas />
      <Navbar />
      <ScrollProgressIndicator />
      <div className="static-scroll-mask">
        <div ref={stageRef} className="three-scroll-stage">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/project/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <ThreeScrollProvider>
            <StaticScrollShell />
          </ThreeScrollProvider>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
