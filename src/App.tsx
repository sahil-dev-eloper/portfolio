import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getGameButtonClass } from './components/village/VillageUI';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
import { SoundProvider } from './context/SoundContext';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';

const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((mod) => ({
    default: mod.ProjectDetailPage,
  }))
);

function RouteFallback() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="village-panel rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <span className="h-4 w-4 animate-spin rounded-full border-2 border-amber-600 border-t-transparent" />
          <span className="font-display text-sm font-bold text-[#3b2311] dark:text-amber-100">
            Loading village blueprint...
          </span>
        </div>
        <div className="mt-5 h-60 animate-pulse rounded-xl bg-amber-900/10 dark:bg-white/[0.06]" />
      </div>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-center justify-center px-4 py-12 text-center">
      <div className="village-panel w-full max-w-lg rounded-3xl p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#7a4620] bg-amber-400/25 text-[#78350f] dark:border-amber-500/40 dark:text-amber-300">
          <Compass className="h-7 w-7" />
        </div>
        <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#92400e] dark:text-amber-400">
          404 · Uncharted Fog
        </p>
        <h1 className="mt-2 font-clash text-3xl text-[#2a1a0d] dark:text-amber-50">
          Territory Not Found
        </h1>
        <p className="mt-2 text-sm text-[#5c432c] dark:text-[#c8b69b]">
          The route you requested lies beyond the village walls.
        </p>
        <Link to="/" className={getGameButtonClass('gold', 'mt-6 px-6 py-2.5 text-sm')}>
          Return to Village
        </Link>
      </div>
    </main>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <SoundProvider>
        <PortfolioDataProvider>
          <BrowserRouter>
            <div className="village-meadow-bg flex min-h-screen flex-col text-[#2a1a0d] transition-colors dark:text-[#fbf3e4]">
              <Navbar />
              <div className="flex-1">
                <Suspense fallback={<RouteFallback />}>
                  <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/projects/:owner/:repo" element={<ProjectDetailPage />} />
                    <Route path="*" element={<NotFoundPage />} />
                  </Routes>
                </Suspense>
              </div>
              <Footer />
            </div>
          </BrowserRouter>
        </PortfolioDataProvider>
      </SoundProvider>
    </ThemeProvider>
  );
}

export default App;
