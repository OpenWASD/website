import type { MouseEvent } from 'react';
import type { PageRoute } from '../components/Layout';

interface AboutPageProps {
  onNavigate: (target: PageRoute, hash?: string) => void;
}

const ABOUT_STEPS = [
  {
    num: '01',
    title: 'Download',
    href: '/#download',
    hash: '#download',
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 3v12" />
        <path d="m7 10 5 5 5-5" />
        <path d="M5 20h14" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Install',
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <path d="M12 22V12" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="m12 7 3.5-2" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Connect',
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m7 7 10 10-5 5V2l5 5L7 17" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Enjoy',
    icon: (
      <svg
        width="34"
        height="34"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="2" y="6" width="20" height="12" rx="6" />
        <path d="M6 12h4" />
        <path d="M8 10v4" />
        <circle cx="15.5" cy="11" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="17.8" cy="13.2" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
] as const;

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

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleDownloadStepClick = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate('home', hash);
  };

  return (
    <>
      <section className="section about-hero" id="about-top">
        <div className="container about-hero-inner">
          <h1 className="about-hero-title">
            Effortless Controller
            <br />
            Mapping Software
          </h1>
          <p className="about-hero-lead">
            When it comes to controller mapping software,{' '}
            <strong>simple, accessible, and free is priceless.</strong> That&apos;s why OpenWASD is
            committed to staying free, giving gamers everything they need to map their controllers
            and get straight into their games — hassle-free.
          </p>
        </div>
      </section>

      <section className="section section--subtle about-steps-section" id="about-steps">
        <div className="container">
          <div className="section-header section-header--center about-steps-header">
            <h2 className="section-title">Let&apos;s OpenWASD together!</h2>
          </div>

          <div className="about-steps-grid">
            {ABOUT_STEPS.map((step) => {
              const content = (
                <>
                  <span className="about-step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <h3 className="about-step-title">{step.title}</h3>
                  <div className="about-step-icon">{step.icon}</div>
                </>
              );

              if ('href' in step) {
                return (
                  <a
                    key={step.num}
                    href={step.href}
                    className="about-step-card about-step-card--link"
                    id={`about-step-${step.num}`}
                    onClick={(e) => handleDownloadStepClick(e, step.hash)}
                  >
                    {content}
                  </a>
                );
              }

              return (
                <div key={step.num} className="about-step-card" id={`about-step-${step.num}`}>
                  {content}
                </div>
              );
            })}
          </div>

          <p className="about-tagline">
            No subscriptions, no pesky trials, it&apos;s that simple!
          </p>
        </div>
      </section>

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
    </>
  );
}
