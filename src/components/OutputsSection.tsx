export function OutputsSection() {
  return (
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="16" rx="3" />
                <path d="M8 12h4m-2-2v4M16 11h.01M18 13h.01" strokeLinecap="round" />
              </svg>
            </div>
            <h3>Hybrid Xbox 360 + KB/Mouse</h3>
            <p>
              Play natively as an Xbox 360 controller while simultaneously binding bonus buttons to
              keyboard shortcuts, screenshots, media controls, or a Hold-to-Mouse desktop shift
              layer.
            </p>
            <div className="output-meta">VirtualTargetType::HybridXboxKbMouse</div>
          </article>

          <article className="output-card">
            <div className="output-icon" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
  );
}
