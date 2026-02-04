'use client';

import { useEffect } from 'react';
import { useStore } from './store/useStore';
import HomeSection from './sections/HomeSection';
import EspaciosSection from './sections/EspaciosSection';
import EventosSection from './sections/EventosSection';
import ChatSection from './sections/ChatSection';
import CuentaSection from './sections/CuentaSection';
import SobreSection from './sections/SobreSection';

export default function App() {
  const { currentSection, setData, setInsights } = useStore();

  useEffect(() => {
    // Load data on mount
    Promise.all([
      fetch('/data.json').then(res => res.json()),
      fetch('/insights.json').then(res => res.json())
    ])
    .then(([dataRes, insightsRes]) => {
      setData(dataRes);
      setInsights(insightsRes);
    })
    .catch(err => console.error('Error loading data:', err));
  }, [setData, setInsights]);

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <HomeSection />;
      case 'espacios':
        return <EspaciosSection />;
      case 'eventos':
        return <EventosSection />;
      case 'chat':
        return <ChatSection />;
      case 'cuenta':
        return <CuentaSection />;
      case 'sobre':
        return <SobreSection />;
      default:
        return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen">
      {renderSection()}
    </div>
  );
}
