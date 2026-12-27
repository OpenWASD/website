import { useState } from 'react';

const NAV_ITEMS = [
  { href: '#controllers', label: 'Controllers' },
  { href: '#outputs', label: 'Outputs' },
  { href: '#lab', label: 'Interactive Lab' },
  { href: '#features', label: 'Features' },
  { href: '#presets', label: 'Presets' },
  { href: '#platforms', label: 'Platforms' },
] as const;

interface HeaderProps {
  versionTag: string;
}

export function Header({ versionTag }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="site-header" id="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" id="nav-brand" aria-label="OpenWASD Home">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none">
              <rect
                x="3"
                y="7"
                width="18"
                height="10"
                rx="5"
                stroke="#FFFFFF"
                strokeWidth="1.8"
              />
              <path
                d="M8 10V14M6 12H10"
                stroke="#FFFFFF"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="15.5" cy="11" r="1.2" fill="#FF6214" />
              <circle cx="17.5" cy="13" r="1.2" fill="#FFFFFF" />
            </svg>
          </span>
          <span>OpenWASD</span>
          <span className="brand-version">{versionTag}</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a
            href="https://github.com/OpenWASD/openwasd"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary btn--sm"
            id="header-github-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.98 10.98 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.8-.01 3.18 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
            </svg>
            GitHub
          </a>
          <a href="#platforms" className="btn btn--primary btn--sm" id="header-download-btn">
            Get OpenWASD
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-btn"
          id="mobile-menu-toggle"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      <div className={`mobile-nav${mobileOpen ? ' is-open' : ''}`} id="mobile-nav">
        <ul>
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMobileOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#faq" onClick={() => setMobileOpen(false)}>
              FAQ
            </a>
          </li>
        </ul>
        <div className="mobile-nav-actions">
          <a href="#platforms" className="btn btn--primary" onClick={() => setMobileOpen(false)}>
            Get OpenWASD Free
          </a>
          <a
            href="https://github.com/OpenWASD/openwasd"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--secondary"
          >
            View Source on GitHub
          </a>
        </div>
      </div>
    </header>
  );
}
