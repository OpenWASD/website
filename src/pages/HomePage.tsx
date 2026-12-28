import { useState } from 'react';
import heroControllerImg from '../assets/hero-controller.jpg';
import {
  detectVisitorOs,
  FAQ_ITEMS,
  OPENWASD_RELEASES_URL,
  OS_RELEASE_DOWNLOADS,
  OS_RELEASE_LIST,
  PLATFORM_GUIDES,
  type LatestReleaseInfo,
  type PlatformId,
} from '../data';

const FREE_COOKIES_URL = 'https://www.youtube.com/watch?v=dQw4w9WgXcQ';

interface HomePageProps {
  onCopy: (text: string, label: string) => void;
  release: LatestReleaseInfo;
}

export function HomePage({ onCopy, release }: HomePageProps) {
  const [detectedOs] = useState<PlatformId>(() => detectVisitorOs());
  const [activeOs, setActiveOs] = useState<PlatformId>(() => detectVisitorOs());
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
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="hero-kicker">
              <strong>OPEN-SOURCE REMAPPER</strong>
              <span>/</span>
              <span>MIT LICENSE · RUST + FLUTTER</span>
            </p>
            <h1 className="hero-title">
              Any controller.
              <br />
              Any game.
              <br />
              Zero paywalls<span className="accent-dot">.</span>
            </h1>
            <p className="hero-subtitle">
              Turn your Google Stadia, DualSense, DualShock 4, Switch Pro, Steam, Xbox, or generic
              HID gamepad into a Virtual Xbox 360, Virtual DualShock 4, or Keyboard &amp; Mouse —
              driven by a 125 Hz native Rust engine across Windows, Linux, and macOS.
            </p>
            <div className="hero-actions">
              <a href="#platforms" className="btn btn--primary" id="hero-cta-download">
                <svg
                  width="17"
                  height="17"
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
                Download &amp; Setup Guide
              </a>
              <a
                href={FREE_COOKIES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--secondary"
                id="hero-cta-cookies"
              >
                Free Cookies
              </a>
            </div>

            <div className="hero-specs" aria-label="Key technical specifications">
              <div className="hero-spec-item">
                <span className="hero-spec-val">125 Hz</span>
                <span className="hero-spec-label">Rust Remap Engine</span>
              </div>
              <div className="hero-spec-item">
                <span className="hero-spec-val">4 Layers</span>
                <span className="hero-spec-label">Hold or Toggle Shifts</span>
              </div>
              <div className="hero-spec-item">
                <span className="hero-spec-val">Win / Lin / Mac</span>
                <span className="hero-spec-label">Cross-Platform OS</span>
              </div>
              <div className="hero-spec-item">
                <span className="hero-spec-val">$0 Forever</span>
                <span className="hero-spec-label">MIT Open Source</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-stage">
              <img
                src={heroControllerImg}
                alt="OpenWASD minimalist white, cool grey, and signal orange wireless controller studio hardware showcase"
                width={1024}
                height={768}
              />
              <div className="hero-callout-bar" aria-label="Sample hybrid remapping shortcuts">
                <div className="hero-callout" id="hero-callout-capture">
                  <span className="hero-callout-in">Stadia Capture</span>
                  <span className="hero-callout-out">
                    <span>→</span> Screenshot (F12)
                  </span>
                </div>
                <div className="hero-callout" id="hero-callout-assistant">
                  <span className="hero-callout-in">Hold Assistant</span>
                  <span className="hero-callout-out">
                    <span>→</span> Shift 1 Desktop
                  </span>
                </div>
                <div className="hero-callout" id="hero-callout-curve">
                  <span className="hero-callout-in">Right Stick</span>
                  <span className="hero-callout-out">
                    <span>→</span> Precision Curve
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--subtle" id="outputs">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Virtual Output Modes</span>
            <h2 className="section-title">One physical pad. Four native personalities.</h2>
            <p className="section-lead">
              Present your controller to Windows, Linux, or macOS games as the exact device they
              expect — or combine virtual gamepad axes with desktop keyboard and mouse bindings
              simultaneously.
            </p>
          </div>

          <div className="output-grid">
            <article className="output-card output-card--featured">
              <div className="output-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="16" rx="3" />
                  <path d="M8 12h4m-2-2v4M16 11h.01M18 13h.01" strokeLinecap="round" />
                </svg>
              </div>
              <h3>Hybrid Xbox 360 + KB/Mouse</h3>
              <p>
                Play natively as an Xbox 360 controller while simultaneously binding bonus buttons
                to keyboard shortcuts, screenshots, media controls, or a Hold-to-Mouse desktop shift
                layer.
              </p>
              <div className="output-meta">VirtualTargetType::HybridXboxKbMouse</div>
            </article>

            <article className="output-card">
              <div className="output-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="m8.5 8.5 7 7m0-7-7 7" strokeLinecap="round" />
                </svg>
              </div>
              <h3>Virtual Xbox 360 (XInput)</h3>
              <p>
                Works out of the box with Steam, Xbox Game Pass, Epic Games, GOG, and emulators —
                giving Bluetooth Stadia, Switch Pro, and generic HID gamepads rock-solid XInput
                support.
              </p>
              <div className="output-meta">VirtualTargetType::Xbox360</div>
            </article>

            <article className="output-card">
              <div className="output-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M12 4 15.5 10h-7L12 4Z" />
                  <rect x="4.5" y="13.5" width="5.5" height="5.5" rx="1" />
                  <circle cx="16.75" cy="16.25" r="2.75" />
                </svg>
              </div>
              <h3>Virtual DualShock 4</h3>
              <p>
                Emulate a Sony DualShock 4 controller — including Touchpad click mapping — for
                PlayStation Remote Play and PC titles with native PlayStation button prompts.
              </p>
              <div className="output-meta">VirtualTargetType::DualShock4</div>
            </article>

            <article className="output-card">
              <div className="output-icon" aria-hidden="true">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2.5" y="6" width="19" height="12" rx="2.5" />
                  <path d="M6.5 10h2m2.5 0h2m2.5 0h2M7 14h10" strokeLinecap="round" />
                </svg>
              </div>
              <h3>Pure Keyboard &amp; Mouse</h3>
              <p>
                Turn any controller into a Steam Controller-style WASD + Precision Mouse aim setup
                with hair-trigger clicks, key chords, scroll wheel ticks, and toggleable sprint.
              </p>
              <div className="output-meta">VirtualTargetType::KeyboardMouse</div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="platforms">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Download &amp; Cross-Platform Setup</span>
            <h2 className="section-title">
              Download ready-to-run builds or compile from source.
            </h2>
            <p className="section-lead">
              Grab prebuilt installers for Windows, macOS, and Linux directly from GitHub Releases —
              no Rust or Flutter required — or build locally with a single Git workflow.
            </p>
          </div>

          <div className="platform-tabs" role="tablist" aria-label="Operating System Setup">
            {PLATFORM_GUIDES.map((guide) => {
              const active = guide.id === activeOs;
              const isDetected = guide.id === detectedOs;
              return (
                <button
                  key={guide.id}
                  type="button"
                  id={`os-tab-${guide.id}`}
                  role="tab"
                  aria-selected={active}
                  className={`platform-tab${active ? ' is-active' : ''}`}
                  onClick={() => setActiveOs(guide.id)}
                >
                  {guide.tabLabel}
                  {isDetected ? <span className="platform-tab-badge">Your OS</span> : null}
                </button>
              );
            })}
          </div>

          {PLATFORM_GUIDES.map((guide) => {
            const isCurrent = guide.id === activeOs;
            const plainCommands = guide.commands.map((line) => line.text).join('\n');
            const osRelease = OS_RELEASE_DOWNLOADS[guide.id];
            const primarySize =
              release.assetSizes[osRelease.primary.filename] ?? osRelease.primary.fallbackSizeMb;
            const secondarySize = osRelease.secondary
              ? (release.assetSizes[osRelease.secondary.filename] ??
                osRelease.secondary.fallbackSizeMb)
              : null;

            return (
              <div
                key={guide.id}
                className={`platform-panel${isCurrent ? ' is-active' : ''}`}
                id={`os-panel-${guide.id}`}
                role="tabpanel"
                aria-labelledby={`os-tab-${guide.id}`}
              >
                <div className="platform-release-card">
                  <div className="platform-release-meta">
                    <div className="platform-release-badges">
                      <span className="release-version-pill">Latest · {release.tagName}</span>
                      <span className="release-file-tag">
                        {osRelease.primary.filename} · {primarySize}
                      </span>
                    </div>
                    <h3>Ready-to-run build for {osRelease.osName}</h3>
                    <p>{osRelease.primary.note}</p>
                  </div>

                  <div className="platform-release-actions">
                    <a
                      href={osRelease.primary.url}
                      className="btn btn--primary"
                      id={`platform-download-${guide.id}`}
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
                      {osRelease.primary.label}
                    </a>
                    {osRelease.secondary ? (
                      <a
                        href={osRelease.secondary.url}
                        className="btn btn--secondary"
                        id={`platform-download-${guide.id}-secondary`}
                      >
                        {osRelease.secondary.label} ({secondarySize})
                      </a>
                    ) : null}
                    <a
                      href={OPENWASD_RELEASES_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="release-notes-link"
                    >
                      All releases &amp; notes →
                    </a>
                  </div>
                </div>

                <div className="platform-steps">
                  {guide.steps.map((step, idx) => (
                    <div key={step.title} className="platform-step">
                      <span className="step-num">{idx + 1}</span>
                      <div>
                        <h4>{step.title}</h4>
                        <p>{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="platform-terminal">
                  <div className="terminal-head">
                    <span>Build from Source (Git) · {guide.terminalTitle}</span>
                    <button
                      type="button"
                      className="btn btn--dark-outline btn--sm copy-cmd-btn"
                      onClick={() => onCopy(plainCommands, 'Build commands copied to clipboard')}
                    >
                      Copy
                    </button>
                  </div>
                  <pre className="terminal-code" id={`cmd-${guide.id}`}>
                    {guide.commands.map((line, i) => (
                      <span key={i}>
                        {line.kind === 'comment' ? (
                          <span className="cmd-comment">{line.text}</span>
                        ) : line.kind === 'accent' ? (
                          <span className="cmd-accent">{line.text}</span>
                        ) : (
                          line.text
                        )}
                        {i < guide.commands.length - 1 ? '\n' : ''}
                      </span>
                    ))}
                  </pre>
                </div>
              </div>
            );
          })}

          <div className="arch-pipeline">
            <p className="arch-pipeline-title">System Signal Architecture</p>
            <div className="arch-nodes">
              <div className="arch-node">
                <strong>Physical Hardware</strong>
                <span>HIDAPI · gilrs · evdev (USB/BLE)</span>
              </div>
              <div className="arch-arrow" aria-hidden="true">
                →
              </div>
              <div className="arch-node arch-node--accent">
                <strong>openwasd-engine (Rust)</strong>
                <span>125 Hz · Curves · Shifts · Macros</span>
              </div>
              <div className="arch-arrow" aria-hidden="true">
                ⇄
              </div>
              <div className="arch-node">
                <strong>Flutter Desktop UI</strong>
                <span>WebSocket JSON-RPC :41937</span>
              </div>
              <div className="arch-arrow" aria-hidden="true">
                →
              </div>
              <div className="arch-node">
                <strong>Virtual Outputs</strong>
                <span>ViGEmBus · uinput · SendInput/CGEvent</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--subtle" id="faq">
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

      <section className="section" id="download">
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
    </>
  );
}
