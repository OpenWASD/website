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

export function OpenSourceComparison() {
  return (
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
  );
}
