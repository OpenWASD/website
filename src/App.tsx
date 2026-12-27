import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { FaqDownloadSection } from './components/FaqDownloadSection';
import { Header, type PageRoute } from './components/Header';
import { Hero } from './components/Hero';
import { OutputsSection } from './components/OutputsSection';
import { PlatformsSection } from './components/PlatformsSection';
import { SiteFooter } from './components/SiteFooter';
import { useLatestRelease } from './data/releases';

function resolveRoute(pathname: string): PageRoute {
  const normalized = pathname.replace(/\/+$/, '').toLowerCase();
  return normalized === '/about' ? 'about' : 'home';
}

export function App() {
  const release = useLatestRelease();
  const [page, setPage] = useState<PageRoute>(() => resolveRoute(window.location.pathname));

  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onPopState = () => {
      setPage(resolveRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.title =
      page === 'about'
        ? 'About — OpenWASD | Effortless Controller Mapping Software'
        : 'OpenWASD — Free, Open-Source Cross-Platform Controller Remapper';
  }, [page]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleNavigate = useCallback((target: PageRoute, hash?: string) => {
    const nextPath = target === 'about' ? '/about' : hash ? `/${hash}` : '/';
    if (window.location.pathname + window.location.hash !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setPage(target);

    if (hash) {
      const targetId = hash.replace(/^#/, '');
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setToastVisible(true);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2400);
  }, []);

  const handleCopy = useCallback(
    async (text: string, label: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast(label);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        showToast(label);
      }
    },
    [showToast],
  );

  return (
    <>
      <Header versionTag={release.tagName} activePage={page} onNavigate={handleNavigate} />
      <main id="top">
        {page === 'about' ? (
          <AboutPage onNavigate={handleNavigate} />
        ) : (
          <>
            <Hero />
            <OutputsSection />
            <PlatformsSection onCopy={handleCopy} release={release} />
            <FaqDownloadSection release={release} />
          </>
        )}
      </main>
      <SiteFooter />
      <div
        className={`copy-toast${toastVisible ? ' is-visible' : ''}`}
        id="copy-toast"
        role="status"
        aria-live="polite"
      >
        {toastMessage}
      </div>
    </>
  );
}

export default App;
