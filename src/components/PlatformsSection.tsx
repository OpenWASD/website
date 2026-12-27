import { useState } from 'react';
import { PLATFORM_GUIDES, type PlatformId } from '../data/openwasdData';
import {
  detectVisitorOs,
  OPENWASD_RELEASES_URL,
  OS_RELEASE_DOWNLOADS,
  type LatestReleaseInfo,
} from '../data/releases';

interface PlatformsSectionProps {
  onCopy: (text: string, label: string) => void;
  release: LatestReleaseInfo;
}

export function PlatformsSection({ onCopy, release }: PlatformsSectionProps) {
  const [detectedOs] = useState<PlatformId>(() => detectVisitorOs());
  const [activeOs, setActiveOs] = useState<PlatformId>(() => detectVisitorOs());

  return (
    <section className="section" id="platforms">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Download &amp; Cross-Platform Setup</span>
          <h2 className="section-title">Download ready-to-run builds or compile from source.</h2>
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
  );
}
