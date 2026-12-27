import { useEffect, useRef, useState } from 'react';
import {
  CURVE_FORMULAS,
  CURVE_PRESET_ORDER,
  processStick,
  processTrigger,
  type ResponseCurvePreset,
} from '../data/curves';
import {
  CONTROL_META,
  SHIFT_LAYERS,
  type ControlId,
  type ShiftLayerIndex,
} from '../data/openwasdData';

export type LabTabId = 'mapper' | 'curves';

interface InteractiveLabProps {
  activeTab: LabTabId;
  onTabChange: (tab: LabTabId) => void;
  activeLayer: ShiftLayerIndex;
  onLayerChange: (layer: ShiftLayerIndex) => void;
  selectedControl: ControlId;
  onSelectControl: (control: ControlId) => void;
}

export function InteractiveLab({
  activeTab,
  onTabChange,
  activeLayer,
  onLayerChange,
  selectedControl,
  onSelectControl,
}: InteractiveLabProps) {
  // Mapper telemetry state
  const [firingControl, setFiringControl] = useState<ControlId | null>(null);
  const [frameCount, setFrameCount] = useState(0);
  const [lastSignal, setLastSignal] = useState<{
    control: ControlId;
    layer: ShiftLayerIndex;
    frame: string;
  } | null>(null);
  const fireTimerRef = useRef<number | null>(null);

  // Curve & Trigger Lab state
  const [curve, setCurve] = useState<ResponseCurvePreset>('precision');
  const [innerDeadzone, setInnerDeadzone] = useState(0.08);
  const [outerDeadzone, setOuterDeadzone] = useState(0.98);
  const [sensitivity, setSensitivity] = useState(1.15);
  const [triggerDeadzone, setTriggerDeadzone] = useState(0.05);
  const [hairTrigger, setHairTrigger] = useState(true);
  const [triggerPull, setTriggerPull] = useState(0.18);
  const [rawStick, setRawStick] = useState<{ x: number; y: number }>({
    x: 0.52,
    y: -0.34,
  });

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const padRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const currentLayer = SHIFT_LAYERS[activeLayer];
  const currentMeta = CONTROL_META[selectedControl];
  const currentBinding = currentLayer.bindings[selectedControl];

  const stickResult = processStick(rawStick.x, rawStick.y, {
    curve,
    innerDeadzone,
    outerDeadzone,
    sensitivity,
  });

  const triggerOutput = processTrigger(triggerPull, triggerDeadzone, hairTrigger);
  const curveFormula = CURVE_FORMULAS[curve];

  // Clean up fire timer on unmount
  useEffect(() => {
    return () => {
      if (fireTimerRef.current !== null) {
        window.clearTimeout(fireTimerRef.current);
      }
    };
  }, []);

  // Draw live response curve canvas whenever curve parameters or tab change
  useEffect(() => {
    if (activeTab !== 'curves') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const logicalW = 380;
    const logicalH = 250;
    if (canvas.width !== logicalW * dpr || canvas.height !== logicalH * dpr) {
      canvas.width = logicalW * dpr;
      canvas.height = logicalH * dpr;
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const pad = { top: 20, right: 20, bottom: 34, left: 42 };
    const w = logicalW - pad.left - pad.right;
    const h = logicalH - pad.top - pad.bottom;

    ctx.clearRect(0, 0, logicalW, logicalH);

    // Background plot
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(pad.left, pad.top, w, h);

    // Inner deadzone shaded band
    const innerX = pad.left + innerDeadzone * w;
    ctx.fillStyle = 'rgba(244, 81, 0, 0.08)';
    ctx.fillRect(pad.left, pad.top, innerX - pad.left, h);

    // Outer saturation shaded band
    const outerX = pad.left + outerDeadzone * w;
    ctx.fillStyle = 'rgba(23, 24, 28, 0.05)';
    ctx.fillRect(outerX, pad.top, pad.left + w - outerX, h);

    // Reference axis lines
    ctx.strokeStyle = '#ECECE8';
    ctx.lineWidth = 1;
    for (const step of [0.25, 0.5, 0.75]) {
      const gx = pad.left + step * w;
      const gy = pad.top + h - step * h;
      ctx.beginPath();
      ctx.moveTo(gx, pad.top);
      ctx.lineTo(gx, pad.top + h);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(pad.left, gy);
      ctx.lineTo(pad.left + w, gy);
      ctx.stroke();
    }

    // 1:1 linear identity reference
    ctx.strokeStyle = '#C8C9C3';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.left, pad.top + h);
    ctx.lineTo(pad.left + w, pad.top);
    ctx.stroke();
    ctx.setLineDash([]);

    // Active response curve
    ctx.strokeStyle = '#F45100';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (let i = 0; i <= 120; i++) {
      const raw = i / 120;
      const out = processStick(raw, 0, {
        curve,
        innerDeadzone,
        outerDeadzone,
        sensitivity,
      }).outMag;
      const px = pad.left + raw * w;
      const py = pad.top + h - out * h;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();

    // Live thumbstick marker
    const dotX = pad.left + stickResult.rawMag * w;
    const dotY = pad.top + h - stickResult.outMag * h;

    ctx.strokeStyle = 'rgba(23, 24, 28, 0.35)';
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 3]);
    ctx.beginPath();
    ctx.moveTo(dotX, pad.top + h);
    ctx.lineTo(dotX, dotY);
    ctx.lineTo(pad.left, dotY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = '#17181C';
    ctx.beginPath();
    ctx.arc(dotX, dotY, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#FFFFFF';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Border & labels
    ctx.strokeStyle = '#D2D3CE';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad.left, pad.top, w, h);

    ctx.fillStyle = '#767A84';
    ctx.font = '600 10.5px "JetBrains Mono", monospace';
    ctx.fillText('0.0', pad.left - 24, pad.top + h + 3);
    ctx.fillText('1.0', pad.left - 24, pad.top + 8);
    ctx.fillText('Physical Deflection →', pad.left + w / 2 - 64, logicalH - 9);

    ctx.restore();
  }, [
    activeTab,
    curve,
    innerDeadzone,
    outerDeadzone,
    sensitivity,
    stickResult.rawMag,
    stickResult.outMag,
  ]);

  const handleSimulatePress = () => {
    setFrameCount((n) => n + 1);
    setLastSignal({
      control: selectedControl,
      layer: activeLayer,
      frame: currentBinding.frame,
    });
    setFiringControl(selectedControl);
    if (fireTimerRef.current !== null) {
      window.clearTimeout(fireTimerRef.current);
    }
    fireTimerRef.current = window.setTimeout(() => {
      setFiringControl(null);
    }, 260);
  };

  const updateStickFromPointer = (clientX: number, clientY: number) => {
    const padEl = padRef.current;
    if (!padEl) return;
    const rect = padEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width / 2;
    let nx = (clientX - cx) / maxR;
    let ny = (clientY - cy) / maxR;
    const mag = Math.hypot(nx, ny);
    if (mag > 1) {
      nx /= mag;
      ny /= mag;
    }
    setRawStick({ x: nx, y: ny });
  };

  const hotspotProps = (control: ControlId, ariaLabel: string) => ({
    className: `ctrl-hotspot${selectedControl === control ? ' is-selected' : ''}${
      firingControl === control ? ' is-firing' : ''
    }`,
    tabIndex: 0,
    role: 'button' as const,
    'aria-label': ariaLabel,
    onClick: () => onSelectControl(control),
    onKeyDown: (e: React.KeyboardEvent<SVGGElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onSelectControl(control);
      }
    },
  });

  return (
    <section className="section section--subtle" id="lab">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Interactive Workbench</span>
          <h2 className="section-title">Inspect real shift layers &amp; curve math live.</h2>
          <p className="section-lead">
            Click controls on the interactive hardware schematic to explore OpenWASD&apos;s 4 Shift
            Layers, or switch to the Stick &amp; Trigger Lab running the exact mathematical
            functions from <code>engine/src/curves.rs</code>.
          </p>
        </div>

        <div className="lab-tabs" role="tablist" aria-label="Interactive Lab Mode">
          <button
            type="button"
            className={`lab-tab${activeTab === 'mapper' ? ' is-active' : ''}`}
            id="tab-mapper-btn"
            role="tab"
            aria-selected={activeTab === 'mapper'}
            aria-controls="panel-mapper"
            onClick={() => onTabChange('mapper')}
          >
            Controller Mapper &amp; Shift Layers
          </button>
          <button
            type="button"
            className={`lab-tab${activeTab === 'curves' ? ' is-active' : ''}`}
            id="tab-curves-btn"
            role="tab"
            aria-selected={activeTab === 'curves'}
            aria-controls="panel-curves"
            onClick={() => onTabChange('curves')}
          >
            Analog Stick Curves &amp; Hair-Triggers
          </button>
        </div>

        {/* Panel 1: Controller Mapper & Shift Layers */}
        <div
          className={`lab-panel${activeTab === 'mapper' ? ' is-active' : ''}`}
          id="panel-mapper"
          role="tabpanel"
          aria-labelledby="tab-mapper-btn"
        >
          <div className="lab-toolbar">
            <div className="layer-switcher" role="group" aria-label="Shift Layer selector">
              {SHIFT_LAYERS.map((layer) => (
                <button
                  key={layer.index}
                  type="button"
                  id={`layer-btn-${layer.index}`}
                  className={`layer-btn${activeLayer === layer.index ? ' is-active' : ''}`}
                  onClick={() => onLayerChange(layer.index)}
                >
                  <span className="layer-index">{layer.shortLabel}</span> {layer.name}
                </button>
              ))}
            </div>
            <div className="engine-status-readout">
              <span className="status-led" aria-hidden="true" />
              <span>openwasd-engine · 125 Hz · ws://127.0.0.1:41937</span>
            </div>
          </div>

          <div className="mapper-workspace">
            <div className="mapper-canvas-pane">
              <svg
                className="controller-svg"
                viewBox="0 0 600 370"
                role="img"
                aria-label="Interactive OpenWASD controller remapping diagram"
              >
                <defs>
                  <linearGradient id="shellGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#EAEAE6" />
                  </linearGradient>
                  <filter id="softDrop" x="-10%" y="-10%" width="120%" height="125%">
                    <feDropShadow
                      dx="0"
                      dy="10"
                      stdDeviation="10"
                      floodColor="#17181C"
                      floodOpacity="0.08"
                    />
                  </filter>
                </defs>

                <g {...hotspotProps('LeftTrigger', 'Left Trigger')}>
                  <rect
                    className="btn-shape"
                    x="115"
                    y="16"
                    width="84"
                    height="30"
                    rx="10"
                    fill="#E3E3DE"
                    stroke="#B6B8B2"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="157" y="31">
                    LT
                  </text>
                </g>

                <g {...hotspotProps('RightTrigger', 'Right Trigger')}>
                  <rect
                    className="btn-shape"
                    x="401"
                    y="16"
                    width="84"
                    height="30"
                    rx="10"
                    fill="#E3E3DE"
                    stroke="#B6B8B2"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="443" y="31">
                    RT
                  </text>
                </g>

                <g {...hotspotProps('LeftBumper', 'Left Bumper')}>
                  <rect
                    className="btn-shape"
                    x="106"
                    y="54"
                    width="102"
                    height="28"
                    rx="12"
                    fill="#F4F4F1"
                    stroke="#C8C9C3"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="157" y="68">
                    LB
                  </text>
                </g>

                <g {...hotspotProps('RightBumper', 'Right Bumper')}>
                  <rect
                    className="btn-shape"
                    x="392"
                    y="54"
                    width="102"
                    height="28"
                    rx="12"
                    fill="#F4F4F1"
                    stroke="#C8C9C3"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="443" y="68">
                    RB
                  </text>
                </g>

                <path
                  d="M155 82
                     C110 82 78 112 66 164
                     L45 268
                     C38 308 64 338 96 338
                     C126 338 145 314 166 276
                     C178 256 196 248 220 248
                     L380 248
                     C404 248 422 256 434 276
                     C455 314 474 338 504 338
                     C536 338 562 308 555 268
                     L534 164
                     C522 112 490 82 445 82
                     Z"
                  fill="url(#shellGrad)"
                  stroke="#C8C9C3"
                  strokeWidth="2"
                  filter="url(#softDrop)"
                />

                <path
                  d="M98 182 C82 224 72 268 74 304"
                  fill="none"
                  stroke="#DCDCD7"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M502 182 C518 224 528 268 526 304"
                  fill="none"
                  stroke="#DCDCD7"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                <g {...hotspotProps('Dpad', 'D-Pad')}>
                  <path
                    className="btn-shape"
                    d="M142 132 H166 V154 H188 V178 H166 V200 H142 V178 H120 V154 H142 Z"
                    fill="#ECECE8"
                    stroke="#B6B8B2"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <text className="btn-label btn-label--sm" x="154" y="166">
                    DPAD
                  </text>
                </g>

                <g {...hotspotProps('LeftStick', 'Left Stick')}>
                  <circle
                    cx="222"
                    cy="212"
                    r="34"
                    fill="#E3E3DE"
                    stroke="#F45100"
                    strokeWidth="2"
                    strokeOpacity="0.55"
                  />
                  <circle
                    className="btn-shape"
                    cx="222"
                    cy="212"
                    r="24"
                    fill="#FFFFFF"
                    stroke="#9EA1A8"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="222" y="212">
                    LS
                  </text>
                </g>

                <g {...hotspotProps('RightStick', 'Right Stick')}>
                  <circle
                    cx="378"
                    cy="212"
                    r="34"
                    fill="#E3E3DE"
                    stroke="#F45100"
                    strokeWidth="2"
                    strokeOpacity="0.55"
                  />
                  <circle
                    className="btn-shape"
                    cx="378"
                    cy="212"
                    r="24"
                    fill="#FFFFFF"
                    stroke="#9EA1A8"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="378" y="212">
                    RS
                  </text>
                </g>

                <g {...hotspotProps('Back', 'Back / View / Options')}>
                  <rect
                    className="btn-shape"
                    x="246"
                    y="114"
                    width="36"
                    height="22"
                    rx="11"
                    fill="#F4F4F1"
                    stroke="#B6B8B2"
                    strokeWidth="1.4"
                  />
                  <text className="btn-label btn-label--sm" x="264" y="125">
                    ···
                  </text>
                </g>

                <g {...hotspotProps('Start', 'Start / Menu')}>
                  <rect
                    className="btn-shape"
                    x="318"
                    y="114"
                    width="36"
                    height="22"
                    rx="11"
                    fill="#F4F4F1"
                    stroke="#B6B8B2"
                    strokeWidth="1.4"
                  />
                  <text className="btn-label btn-label--sm" x="336" y="125">
                    ≡
                  </text>
                </g>

                <g {...hotspotProps('Assistant', 'Assistant Bonus Button')}>
                  <circle
                    className="btn-shape"
                    cx="272"
                    cy="156"
                    r="14"
                    fill="#FFF2EB"
                    stroke="#F45100"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label btn-label--sm" x="272" y="156">
                    AST
                  </text>
                </g>

                <g {...hotspotProps('Capture', 'Capture Bonus Button')}>
                  <circle
                    className="btn-shape"
                    cx="328"
                    cy="156"
                    r="14"
                    fill="#FFF2EB"
                    stroke="#F45100"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label btn-label--sm" x="328" y="156">
                    CAP
                  </text>
                </g>

                <g {...hotspotProps('Guide', 'Guide / Home Button')}>
                  <circle
                    className="btn-shape"
                    cx="300"
                    cy="188"
                    r="16"
                    fill="#ECECE8"
                    stroke="#9EA1A8"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label btn-label--sm" x="300" y="188">
                    HOME
                  </text>
                </g>

                <g {...hotspotProps('North', 'Y / Triangle Button')}>
                  <circle
                    className="btn-shape"
                    cx="446"
                    cy="126"
                    r="18"
                    fill="#FFFFFF"
                    stroke="#B6B8B2"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="446" y="126">
                    Y
                  </text>
                </g>

                <g {...hotspotProps('West', 'X / Square Button')}>
                  <circle
                    className="btn-shape"
                    cx="408"
                    cy="164"
                    r="18"
                    fill="#FFFFFF"
                    stroke="#B6B8B2"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="408" y="164">
                    X
                  </text>
                </g>

                <g {...hotspotProps('East', 'B / Circle Button')}>
                  <circle
                    className="btn-shape"
                    cx="484"
                    cy="164"
                    r="18"
                    fill="#FFFFFF"
                    stroke="#B6B8B2"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="484" y="164">
                    B
                  </text>
                </g>

                <g {...hotspotProps('South', 'A / Cross Button')}>
                  <circle
                    className="btn-shape"
                    cx="446"
                    cy="202"
                    r="18"
                    fill="#FFFFFF"
                    stroke="#B6B8B2"
                    strokeWidth="1.5"
                  />
                  <text className="btn-label" x="446" y="202">
                    A
                  </text>
                </g>

                <g {...hotspotProps('Paddle1', 'Rear Grip Paddle 1')}>
                  <rect
                    className="btn-shape"
                    x="210"
                    y="274"
                    width="76"
                    height="24"
                    rx="7"
                    fill="#F4F4F1"
                    stroke="#C8C9C3"
                    strokeWidth="1.4"
                    strokeDasharray="4 2"
                  />
                  <text className="btn-label btn-label--sm" x="248" y="286">
                    PADDLE 1
                  </text>
                </g>

                <g {...hotspotProps('Paddle2', 'Rear Grip Paddle 2')}>
                  <rect
                    className="btn-shape"
                    x="314"
                    y="274"
                    width="76"
                    height="24"
                    rx="7"
                    fill="#F4F4F1"
                    stroke="#C8C9C3"
                    strokeWidth="1.4"
                    strokeDasharray="4 2"
                  />
                  <text className="btn-label btn-label--sm" x="352" y="286">
                    PADDLE 2
                  </text>
                </g>
              </svg>

              <p className="mapper-hint">
                Click any button, stick, trigger, or bonus key (<strong>AST</strong> /{' '}
                <strong>CAP</strong>) to inspect its binding on the active Shift Layer.
              </p>
            </div>

            <aside className="mapper-inspector" aria-live="polite">
              <div className="inspector-head">
                <div>
                  <h3 className="inspector-control-name" id="insp-name">
                    {currentMeta.name}
                  </h3>
                  <div className="inspector-control-hw" id="insp-hw">
                    {currentMeta.hw}
                  </div>
                </div>
                <span className="inspector-badge" id="insp-activator">
                  {currentBinding.activator}
                </span>
              </div>

              <div className="inspector-row">
                <span className="inspector-label">Mapped Output Action</span>
                <div className="inspector-output-box">
                  <span id="insp-output">{currentBinding.output}</span>
                </div>
              </div>

              <div className="inspector-row">
                <span className="inspector-label">Behavior on This Layer</span>
                <p className="inspector-notes" id="insp-notes">
                  {currentBinding.notes}
                </p>
              </div>

              <div className="inspector-actions">
                <button
                  type="button"
                  className="btn btn--primary btn--sm"
                  id="test-pad-fire-btn"
                  onClick={handleSimulatePress}
                >
                  Simulate Virtual Test Press
                </button>
                <button
                  type="button"
                  className="btn btn--secondary btn--sm"
                  id="jump-shift-btn"
                  onClick={() => onLayerChange(activeLayer === 0 ? 1 : 0)}
                >
                  {activeLayer === 0 ? 'Preview Shift Layer 1' : 'Return to Layer 0 (Main)'}
                </button>
              </div>

              <div className="signal-monitor">
                <div className="signal-monitor-head">
                  <span>VirtualOutputFrame Telemetry</span>
                  <span id="signal-tick">
                    {frameCount > 0 ? `frame #${frameCount} · 8.0ms (125 Hz)` : 'tick: idle'}
                  </span>
                </div>
                <div className="signal-monitor-line" id="signal-log">
                  {lastSignal ? (
                    <>
                      <strong>{lastSignal.control}</strong> [L{lastSignal.layer}] →{' '}
                      {lastSignal.frame}
                    </>
                  ) : (
                    <>
                      Ready. Press <strong>Simulate Virtual Test Press</strong> to emit a live
                      frame.
                    </>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </div>

        {/* Panel 2: Analog Stick Curve & Hair-Trigger Lab */}
        <div
          className={`lab-panel${activeTab === 'curves' ? ' is-active' : ''}`}
          id="panel-curves"
          role="tabpanel"
          aria-labelledby="tab-curves-btn"
        >
          <div className="lab-toolbar">
            <div className="preset-pills" role="group" aria-label="Response Curve Preset">
              {CURVE_PRESET_ORDER.map((presetId) => (
                <button
                  key={presetId}
                  type="button"
                  id={`curve-btn-${presetId}`}
                  className={`curve-preset-btn${curve === presetId ? ' is-active' : ''}`}
                  onClick={() => setCurve(presetId)}
                >
                  {CURVE_FORMULAS[presetId].label}
                </button>
              ))}
            </div>
            <div className="engine-status-readout">
              <span className="status-led" aria-hidden="true" />
              <span>Exact math from engine/src/curves.rs</span>
            </div>
          </div>

          <div className="curve-workspace">
            <div className="curve-visuals">
              <div className="curve-canvas-wrap">
                <div className="curve-plot-box">
                  <canvas
                    ref={canvasRef}
                    id="curve-canvas"
                    width={380}
                    height={250}
                    aria-label="Response curve graph"
                  />
                </div>

                <div className="stick-pad-box">
                  <div
                    ref={padRef}
                    className="stick-pad"
                    id="stick-pad"
                    aria-label="Draggable virtual thumbstick test pad"
                    onPointerDown={(e) => {
                      draggingRef.current = true;
                      e.currentTarget.setPointerCapture(e.pointerId);
                      updateStickFromPointer(e.clientX, e.clientY);
                    }}
                    onPointerMove={(e) => {
                      if (!draggingRef.current) return;
                      updateStickFromPointer(e.clientX, e.clientY);
                    }}
                    onPointerUp={() => {
                      draggingRef.current = false;
                    }}
                    onPointerCancel={() => {
                      draggingRef.current = false;
                    }}
                  >
                    <div className="stick-pad-crosshair-x" />
                    <div className="stick-pad-crosshair-y" />
                    <div
                      className="stick-pad-deadzone"
                      id="stick-pad-deadzone"
                      style={{
                        width: `${Math.round(innerDeadzone * 100)}%`,
                        height: `${Math.round(innerDeadzone * 100)}%`,
                      }}
                    />
                    <div
                      className="stick-knob-raw"
                      id="stick-knob-raw"
                      title="Raw physical stick position"
                      style={{
                        left: `${50 + rawStick.x * 46}%`,
                        top: `${50 + rawStick.y * 46}%`,
                      }}
                    />
                    <div
                      className="stick-knob-out"
                      id="stick-knob-out"
                      title="Curved virtual output position"
                      style={{
                        left: `${50 + stickResult.x * 46}%`,
                        top: `${50 + stickResult.y * 46}%`,
                      }}
                    />
                  </div>
                  <div className="stick-readout" id="stick-readout">
                    Raw {stickResult.rawMag.toFixed(2)} → Out {stickResult.outMag.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="trigger-sim">
                <div className="trigger-sim-head">
                  <span className="trigger-sim-title">
                    Analog Trigger &amp; Hair-Trigger Simulator
                  </span>
                  <label className="toggle-chip" htmlFor="hair-trigger-toggle">
                    <input
                      type="checkbox"
                      id="hair-trigger-toggle"
                      checked={hairTrigger}
                      onChange={(e) => setHairTrigger(e.target.checked)}
                    />
                    Instant Digital Hair-Trigger Snap
                  </label>
                </div>

                <div className="slider-group">
                  <div className="slider-top">
                    <label htmlFor="trigger-pull-slider">Pull Physical Trigger (LT / RT)</label>
                    <span id="trigger-pull-val">{Math.round(triggerPull * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    id="trigger-pull-slider"
                    min={0}
                    max={100}
                    value={Math.round(triggerPull * 100)}
                    onChange={(e) => setTriggerPull(Number(e.target.value) / 100)}
                  />
                </div>

                <div className="trigger-bars">
                  <div>
                    <div className="meter-label">
                      <span>Physical Raw Pull</span>
                      <span id="trigger-raw-readout">{triggerPull.toFixed(2)}</span>
                    </div>
                    <div className="meter-track">
                      <div
                        className="meter-fill"
                        id="trigger-raw-bar"
                        style={{ width: `${Math.round(triggerPull * 100)}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="meter-label">
                      <span>Virtual Engine Output</span>
                      <span id="trigger-out-readout">
                        {hairTrigger && triggerOutput === 1
                          ? '1.00 (SNAP)'
                          : triggerOutput.toFixed(2)}
                      </span>
                    </div>
                    <div className="meter-track">
                      <div
                        className="meter-fill meter-fill--orange"
                        id="trigger-out-bar"
                        style={{ width: `${Math.round(triggerOutput * 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="curve-controls">
              <div className="slider-group">
                <div className="slider-top">
                  <label htmlFor="inner-dz-slider">Inner Radial Deadzone</label>
                  <span id="inner-dz-val">{innerDeadzone.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  id="inner-dz-slider"
                  min={0}
                  max={50}
                  value={Math.round(innerDeadzone * 100)}
                  onChange={(e) => {
                    const nextInner = Number(e.target.value) / 100;
                    setInnerDeadzone(nextInner);
                    if (outerDeadzone <= nextInner + 0.05) {
                      setOuterDeadzone(Math.min(1, nextInner + 0.08));
                    }
                  }}
                />
              </div>

              <div className="slider-group">
                <div className="slider-top">
                  <label htmlFor="outer-dz-slider">Outer Saturation Threshold</label>
                  <span id="outer-dz-val">{outerDeadzone.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  id="outer-dz-slider"
                  min={55}
                  max={100}
                  value={Math.round(outerDeadzone * 100)}
                  onChange={(e) => setOuterDeadzone(Number(e.target.value) / 100)}
                />
              </div>

              <div className="slider-group">
                <div className="slider-top">
                  <label htmlFor="sensitivity-slider">Sensitivity Multiplier</label>
                  <span id="sensitivity-val">{sensitivity.toFixed(2)}×</span>
                </div>
                <input
                  type="range"
                  id="sensitivity-slider"
                  min={20}
                  max={250}
                  value={Math.round(sensitivity * 100)}
                  onChange={(e) => setSensitivity(Number(e.target.value) / 100)}
                />
              </div>

              <div className="slider-group">
                <div className="slider-top">
                  <label htmlFor="trigger-deadzone-slider">Trigger Deadzone</label>
                  <span id="trigger-deadzone-val">{triggerDeadzone.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  id="trigger-deadzone-slider"
                  min={0}
                  max={45}
                  value={Math.round(triggerDeadzone * 100)}
                  onChange={(e) => setTriggerDeadzone(Number(e.target.value) / 100)}
                />
              </div>

              <div className="formula-card" id="curve-formula-card">
                <strong>{curveFormula.title}</strong>
                <span>{curveFormula.description}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
