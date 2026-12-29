import { useLayoutEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { LoadingScreen } from './LoadingScreen';
import { Navigation } from './Navigation';
import { Hero } from './Hero';
import { About } from './About';
import { Work } from './Work';
import { Projects } from './Projects';
import { Creativity } from './Creativity';
import { Contact } from './Contact';
import { Gallery } from './Gallery';
import { EdgeLens } from './EdgeLens';
import { startExperience } from './experience';

function Portfolio() {
  // The motion layer measures the complete page and owns the live gallery nodes.
  useLayoutEffect(() => {
    startExperience();
  }, []);

  return (
    <>
      <LoadingScreen />
      <Navigation />
      <div id="flow">
        <main>
          <Hero />
          <About />
          <Work />
          <Projects />
          <Creativity />
        </main>
        <Contact />
      </div>
      <div className="peek" aria-hidden="true" />
      <Gallery />
      <div id="cursor" aria-hidden="true" />
      <EdgeLens />
    </>
  );
}

createRoot(document.getElementById('root')).render(<Portfolio />);

// Fast Refresh would leave the previous page's observers and frame loop running.
if (import.meta.hot) {
  import.meta.hot.on('vite:beforeUpdate', () => window.location.reload());
}
