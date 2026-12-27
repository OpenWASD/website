import { OPENWASD_RELEASES_URL } from '../data/releases';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-meta">
          <strong>OpenWASD</strong> — Free, open-source cross-platform controller remapper (MIT
          License).
        </div>
        <div className="footer-links">
          <a
            href="https://github.com/OpenWASD/openwasd"
            target="_blank"
            rel="noopener noreferrer"
          >
            Repository
          </a>
          <a
            href="https://github.com/OpenWASD/openwasd/blob/main/README.md"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
          <a href={OPENWASD_RELEASES_URL} target="_blank" rel="noopener noreferrer">
            Releases
          </a>
          <a
            href="https://github.com/OpenWASD/openwasd/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
          >
            MIT License
          </a>
        </div>
      </div>
    </footer>
  );
}
