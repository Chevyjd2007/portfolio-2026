import { StrictMode, Suspense, lazy } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/playfair-display/400.css';
import '@fontsource/playfair-display/400-italic.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/800.css';
import '@fontsource/playfair-display/900.css';
import '@fontsource/playfair-display/900-italic.css';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import './styles/global.css';
import './styles/intro.css';
import './styles/sections.css';
import './styles/posters.css';
import './styles/work.css';
import './styles/lower.css';
import './styles/closing.css';
import App from './App';
import { initPerf } from './lib/perf';

initPerf();

const PosterTest = lazy(() => import('./posters/PosterTest'));
const testPage = new URLSearchParams(window.location.search).has('posters');

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {testPage ? (
      <Suspense fallback={null}>
        <PosterTest />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
);
