import { useState } from 'react';
import { PLATFORM_GUIDES, type PlatformId } from '../data/openwasdData';

interface PlatformsSectionProps {
  onCopy: (text: string, label: string) => void;
}

export function PlatformsSection({ onCopy }: PlatformsSectionProps) {
  const [activeOs, setActiveOs] = useState<PlatformId>('windows');

  return (
    <section className="section" id="platforms">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Cross-Platform Engineering</span>
          <h2 className="section-title">Native drivers on Windows, Linux &amp; macOS.</h2>
          <p className="section-lead">
            Built cleanly for each operating system&apos;s native input stack with automated GitHub
            Actions builds and one-command local build scripts.
          </p>
        </div>

        <div className="platform-tabs" role="tablist" aria-label="Operating System Setup">
          {PLATFORM_GUIDES.map((guide) => {
            const active = guide.id === activeOs;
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
              </button>
            );
          })}
        </div>

        {PLATFORM_GUIDES.map((guide) => {
          const isCurrent = guide.id === activeOs;
          const plainCommands = guide.commands.map((line) => line.text).join('\n');

          return (
            <div
              key={guide.id}
              className={`platform-panel${isCurrent ? ' is-active' : ''}`}
              id={`os-panel-${guide.id}`}
              role="tabpanel"
              aria-labelledby={`os-tab-${guide.id}`}
            >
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
                  <span>{guide.terminalTitle}</span>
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
