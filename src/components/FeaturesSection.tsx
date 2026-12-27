interface FeatureCardItem {
  num: string;
  title: string;
  description: string;
  tags: readonly string[];
}

const FEATURES: readonly FeatureCardItem[] = [
  {
    num: '01',
    title: '4 Independent Shift Layers',
    description:
      "Quadruple your controller's input capacity. Hold or toggle any button to switch all face buttons, sticks, and triggers into an alternate layout — like holding Stadia Assistant for instant Desktop Mouse & Media controls.",
    tags: ['Layer 0 Main', 'Shift 1–3', 'Hold or Toggle'],
  },
  {
    num: '02',
    title: 'Turbo, Toggle & Timed Macros',
    description:
      'Configure rapid-fire Turbo with exact millisecond half-cycle intervals (e.g., 45 ms = 11 Hz), latch buttons with Toggle mode (ideal for Toggle Sprint), or chain multi-step combos and simultaneous key chords.',
    tags: ['Turbo Hz / ms', 'Latch Toggle', 'Macro hold_ms + delay', 'Key Chords'],
  },
  {
    num: '03',
    title: 'Double-Input Prevention & Rumble',
    description:
      'Stop games from reading both your physical DirectInput pad and virtual XInput pad at once. OpenWASD integrates HidHide on Windows and exclusive kernel EVIOCGRAB on Linux while passing rumble back to your controller.',
    tags: ['Windows HidHide', 'Linux EVIOCGRAB', 'Dual-Motor Rumble'],
  },
  {
    num: '04',
    title: 'Built-in Virtual Test Pad',
    description:
      'Design and verify profiles without even plugging in a controller. OpenWASD ships with a simulated Stadia device and an interactive in-app Test Pad so you can validate shift layers, curves, and macros immediately.',
    tags: ['Simulated Device', 'Live Telemetry', 'Zero-Hardware Testing'],
  },
  {
    num: '05',
    title: 'Shareable Cross-Platform JSON',
    description:
      'Profiles are stored as clean, human-readable JSON files in your OS config directory. Export, diff in Git, or share configs seamlessly between Windows, Linux, and macOS setups.',
    tags: ['JSON Import / Export', 'OS Config Store', '4 Built-in Presets'],
  },
  {
    num: '06',
    title: '125 Hz Rust Daemon + Flutter UI',
    description:
      'The remapping loop runs inside a dedicated low-latency native Rust binary (openwasd-engine) communicating over local WebSocket JSON-RPC (127.0.0.1:41937) with a clean, responsive Flutter desktop app.',
    tags: ['Rust 125 Hz Loop', 'Local WebSocket IPC', 'Flutter Desktop'],
  },
];

export function FeaturesSection() {
  return (
    <section className="section" id="features">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Built for Precision</span>
          <h2 className="section-title">
            Everything you need from a pro remapper. Nothing locked behind tiers.
          </h2>
          <p className="section-lead">
            Every capability listed below is implemented today in OpenWASD&apos;s Rust engine and
            Flutter desktop app — free under the MIT License.
          </p>
        </div>

        <div className="feature-grid">
          {FEATURES.map((item) => (
            <article key={item.num} className="feature-card">
              <span className="feature-num">{item.num}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <ul className="feature-detail-list">
                {item.tags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
