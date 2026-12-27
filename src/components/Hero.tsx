import heroControllerImg from '../assets/hero-controller.jpg';
import type { ControlId } from '../data/openwasdData';

interface HeroProps {
  onJumpToLab: (target: ControlId) => void;
}

export function Hero({ onJumpToLab }: HeroProps) {
  return (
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
            <a href="#lab" className="btn btn--secondary" id="hero-cta-lab">
              Try Interactive Lab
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
              <button
                type="button"
                className="hero-callout"
                id="hero-callout-capture"
                onClick={() => onJumpToLab('Capture')}
              >
                <span className="hero-callout-in">Stadia Capture</span>
                <span className="hero-callout-out">
                  <span>→</span> Screenshot (F12)
                </span>
              </button>
              <button
                type="button"
                className="hero-callout"
                id="hero-callout-assistant"
                onClick={() => onJumpToLab('Assistant')}
              >
                <span className="hero-callout-in">Hold Assistant</span>
                <span className="hero-callout-out">
                  <span>→</span> Shift 1 Desktop
                </span>
              </button>
              <button
                type="button"
                className="hero-callout"
                id="hero-callout-curve"
                onClick={() => onJumpToLab('RightStick')}
              >
                <span className="hero-callout-in">Right Stick</span>
                <span className="hero-callout-out">
                  <span>→</span> Precision Curve
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
