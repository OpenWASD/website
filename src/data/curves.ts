/**
 * Exact TypeScript port of OpenWASD's Rust analog stick and trigger math
 * (`engine/src/curves.rs`).
 */

export type ResponseCurvePreset =
  | 'linear'
  | 'smooth'
  | 'aggressive'
  | 'delayed'
  | 'precision';

export interface StickCurveParams {
  curve: ResponseCurvePreset;
  innerDeadzone: number;
  outerDeadzone: number;
  sensitivity: number;
}

export interface StickCurveResult {
  x: number;
  y: number;
  rawMag: number;
  outMag: number;
}

export interface CurveFormulaMeta {
  id: ResponseCurvePreset;
  label: string;
  title: string;
  description: string;
}

export const CURVE_FORMULAS: Record<ResponseCurvePreset, CurveFormulaMeta> = {
  linear: {
    id: 'linear',
    label: 'Linear',
    title: 'Linear — eval_curve(t)',
    description:
      't — 1:1 raw analog response with deadzone and outer saturation scaling.',
  },
  smooth: {
    id: 'smooth',
    label: 'Smooth',
    title: 'Smooth — eval_curve(t)',
    description:
      't * t * (3.0 - 2.0 * t) — Classic S-curve: gentle center start with smooth mid-range ramp.',
  },
  aggressive: {
    id: 'aggressive',
    label: 'Aggressive',
    title: 'Aggressive — eval_curve(t)',
    description:
      't.powf(0.65) — Concave fast initial ramp ideal for twitch reactions and quick movement.',
  },
  delayed: {
    id: 'delayed',
    label: 'Delayed',
    title: 'Delayed — eval_curve(t)',
    description:
      't.powf(1.85) — Ultra-fine micro-adjustments near center, accelerating sharply toward outer rim.',
  },
  precision: {
    id: 'precision',
    label: 'Precision',
    title: 'Precision — eval_curve(t)',
    description:
      '0.35 * t + 0.65 * t.powf(2.6) — Blended FPS sniping precision near center with full turn speed at max deflection.',
  },
};

export const CURVE_PRESET_ORDER: readonly ResponseCurvePreset[] = [
  'linear',
  'smooth',
  'aggressive',
  'delayed',
  'precision',
] as const;

export function evalCurve(t: number, preset: ResponseCurvePreset): number {
  const c = Math.max(0, Math.min(1, t));
  switch (preset) {
    case 'linear':
      return c;
    case 'smooth':
      return c * c * (3 - 2 * c);
    case 'aggressive':
      return Math.pow(c, 0.65);
    case 'delayed':
      return Math.pow(c, 1.85);
    case 'precision':
      return 0.35 * c + 0.65 * Math.pow(c, 2.6);
  }
}

export function processStick(
  rawX: number,
  rawY: number,
  cfg: StickCurveParams,
): StickCurveResult {
  const mag = Math.hypot(rawX, rawY);
  const inner = Math.max(0, Math.min(0.75, cfg.innerDeadzone));
  const outer = Math.max(inner + 0.05, Math.min(1.0, cfg.outerDeadzone));

  if (mag <= inner || mag < 1e-6) {
    return { x: 0, y: 0, rawMag: Math.min(1, mag), outMag: 0 };
  }

  const normalized = Math.max(0, Math.min(1, (mag - inner) / (outer - inner)));
  const curved = evalCurve(normalized, cfg.curve);
  const scaled = Math.max(0, Math.min(1, curved * cfg.sensitivity));
  const dirX = rawX / mag;
  const dirY = rawY / mag;

  return {
    x: Math.max(-1, Math.min(1, dirX * scaled)),
    y: Math.max(-1, Math.min(1, dirY * scaled)),
    rawMag: Math.min(1, mag),
    outMag: scaled,
  };
}

export function processTrigger(
  raw: number,
  deadzone: number,
  hairTrigger: boolean,
  fullPullThreshold = 0.95,
): number {
  const val = Math.max(0, Math.min(1, raw));
  const dead = Math.max(0, Math.min(0.7, deadzone));
  if (val <= dead) return 0;
  if (hairTrigger) return 1;
  const full = Math.max(dead + 0.05, Math.min(1.0, fullPullThreshold));
  return Math.max(0, Math.min(1, (val - dead) / (full - dead)));
}
