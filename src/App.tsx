import { lazy, Suspense } from 'react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PortfolioDataProvider } from './context/PortfolioDataContext';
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
      <div className="h-8 w-44 animate-pulse rounded bg-zinc-200 dark:bg-white/[0.08]" />
      <div className="mt-6 h-64 animate-pulse rounded-2xl border border-zinc-200 bg-white dark:border-white/[0.08] dark:bg-[#111114]" />
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-violet-500">404</p>
      <h1 className="mt-2 font-display text-3xl font-bold text-zinc-950 dark:text-zinc-50">
        Page Not Found
      </h1>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
        The route you requested does not exist.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-500"
      >
        Return Home
      </Link>
    </main>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <PortfolioDataProvider>
        <BrowserRouter>
          <div className="flex min-h-screen flex-col bg-zinc-50 text-zinc-950 transition-colors dark:bg-[#09090B] dark:text-[#FAFAFA]">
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
    </ThemeProvider>
  );
}

export default App;
