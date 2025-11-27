import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Portfolio from './components/Portfolio';
import Stack from './components/Stack';
import Pricing from './components/Pricing';
import Footer from './components/Footer';
import Freebie from './components/Freebie';
import CourseViewer from './components/CourseViewer';
import { ViewType } from './types';

function App() {
  const [view, setView] = useState<ViewType>('home');

  const renderContent = () => {
    switch (view) {
      case 'course':
        return <CourseViewer />;
      case 'freebie':
        return <Freebie />;
      case 'home':
      default:
        return (
          <>
            <Hero />
            <Portfolio />
            <Stack />
            <Pricing />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar setView={setView} currentView={view} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      {view !== 'course' && <Footer />}
    </div>
  );
}

export default App;