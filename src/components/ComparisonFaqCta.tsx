import { useState } from 'react';
import { FAQ_ITEMS } from '../data/openwasdData';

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

export function ComparisonFaqCta() {
  const [openFaqIds, setOpenFaqIds] = useState<Set<string>>(() => new Set([FAQ_ITEMS[0].id]));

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
          <div className="cta-card">
            <div className="cta-copy">
              <span className="eyebrow">Open Source · MIT License</span>
              <h2>Take full control of every controller you own.</h2>
              <p>
                Grab the latest automated builds from GitHub Actions or compile locally with Rust
                and Flutter in minutes. Free forever, no account required.
              </p>
            </div>
            <div className="cta-actions">
              <a
                href="https://github.com/OpenWASD/openwasd/actions"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
                id="cta-actions-builds"
              >
                Download CI Builds
              </a>
              <a
                href="https://github.com/OpenWASD/openwasd"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
                id="cta-github-repo"
              >
                Star on GitHub
              </a>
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
            <a
              href="https://github.com/OpenWASD/openwasd/actions"
              target="_blank"
              rel="noopener noreferrer"
            >
              CI Builds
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
