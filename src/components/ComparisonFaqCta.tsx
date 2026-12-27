import { useState } from 'react';
import { FAQ_ITEMS } from '../data/openwasdData';
import {
  detectVisitorOs,
  OPENWASD_RELEASES_URL,
  OS_RELEASE_LIST,
  type LatestReleaseInfo,
} from '../data/releases';

interface ComparisonFaqCtaProps {
  release: LatestReleaseInfo;
}

const COMPARISON_ROWS = [
  {
    capability: 'Pricing & License',
    openwasd: '100% Free Forever · MIT Open Source',
    other: 'Paid licenses, feature add-ons, or 7-day trials',
  },
  {
    capability: 'Operating Systems',
    openwasd: 'Windows, Linux (native uinput), & macOS',
    other: 'Windows only',
  },
  {
    capability: 'Account & Privacy',
    openwasd: 'No login, no telemetry, 100% offline local engine',
    other: 'Account sign-in & license activation required',
  },
  {
    capability: 'Google Stadia Controller',
    openwasd: 'Dedicated USB & BLE HID decoder + Capture/Assistant + Rumble',
    other: 'Generic mapping or extra setup',
  },
  {
    capability: 'Profile Format',
    openwasd: 'Plain, portable JSON files across all OSes',
    other: 'Proprietary config archives',
  },
  {
    capability: 'Inspectable Engine',
    openwasd: 'Auditable Rust + Flutter source with CI tests',
    other: 'Closed-source binaries',
  },
] as const;

export function ComparisonFaqCta({ release }: ComparisonFaqCtaProps) {
  const [openFaqIds, setOpenFaqIds] = useState<Set<string>>(() => new Set([FAQ_ITEMS[0].id]));
  const [detectedOs] = useState(() => detectVisitorOs());

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <>
      <section className="section section--dark" id="open-source">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Open-Source First</span>
            <h2 className="section-title">Why gamers choose OpenWASD.</h2>
            <p className="section-lead">
              Inspired by the workflow clarity of commercial remappers, engineered from scratch to
              stay transparent, cross-platform, offline-first, and free forever.
            </p>
          </div>

          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col" className="col-openwasd">
                    OpenWASD (MIT)
                  </th>
                  <th scope="col">Typical Paid Remappers</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.capability}>
                    <td>{row.capability}</td>
                    <td className="col-openwasd">
                      <span className="check-dot" aria-hidden="true" />
                      {row.openwasd}
                    </td>
                    <td className="col-other">{row.other}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="container">
          <div className="section-header section-header--center">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 className="section-title">Practical answers before you install.</h2>
          </div>

          <div className="faq-list" id="faq-list">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqIds.has(item.id);
              return (
                <div key={item.id} className={`faq-item${isOpen ? ' is-open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(item.id)}
                  >
                    <span>{item.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className="faq-content">{item.answer}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section--subtle" id="download">
        <div className="container">
          <div className="cta-card cta-card--downloads">
            <div className="cta-head-row">
              <div className="cta-copy">
                <span className="eyebrow">
                  Open Source · MIT License · Latest {release.tagName}
                </span>
                <h2>Download OpenWASD for your OS.</h2>
                <p>
                  Direct prebuilt packages from GitHub Releases — no Rust, Flutter, or account
                  required. Prefer compiling yourself? See the{' '}
                  <a href="#platforms" className="inline-link">
                    Git build commands above
                  </a>
                  .
                </p>
              </div>
              <div className="cta-actions">
                <a
                  href={OPENWASD_RELEASES_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                  id="cta-all-releases"
                >
                  All Releases ({release.tagName})
                </a>
                <a
                  href="https://github.com/OpenWASD/openwasd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--sm"
                  id="cta-github-repo"
                >
                  Star on GitHub
                </a>
              </div>
            </div>

            <div className="download-os-grid">
              {OS_RELEASE_LIST.map((spec) => {
                const isDetected = spec.id === detectedOs;
                const primarySize =
                  release.assetSizes[spec.primary.filename] ?? spec.primary.fallbackSizeMb;
                const secondarySize = spec.secondary
                  ? (release.assetSizes[spec.secondary.filename] ?? spec.secondary.fallbackSizeMb)
                  : null;

                return (
                  <div
                    key={spec.id}
                    className={`download-os-card${isDetected ? ' is-recommended' : ''}`}
                    id={`download-card-${spec.id}`}
                  >
                    <div className="download-os-card-head">
                      <h3>{spec.osName}</h3>
                      {isDetected ? (
                        <span className="download-os-pill">Detected OS</span>
                      ) : (
                        <span className="download-os-version">{release.tagName}</span>
                      )}
                    </div>
                    <p className="download-os-sub">{spec.subtitle}</p>
                    <p className="download-os-note">{spec.primary.note}</p>

                    <div className="download-os-buttons">
                      <a
                        href={spec.primary.url}
                        className={`btn ${isDetected ? 'btn--primary' : 'btn--secondary'} download-os-btn`}
                        id={`cta-download-${spec.id}`}
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          aria-hidden="true"
                        >
                          <path
                            d="M12 3v12m0 0l-5-5m5 5l5-5M5 20h14"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{spec.primary.shortLabel}</span>
                        <span className="download-size-tag">{primarySize}</span>
                      </a>

                      {spec.secondary ? (
                        <a
                          href={spec.secondary.url}
                          className="download-alt-link"
                          id={`cta-download-${spec.id}-alt`}
                        >
                          Or download {spec.secondary.label} · {secondarySize}
                        </a>
                      ) : (
                        <span className="download-filename-meta">{spec.primary.filename}</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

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
    </>
  );
}
