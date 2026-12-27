import { useState } from 'react';
import { PRESETS } from '../data/openwasdData';

interface PresetsSectionProps {
  onCopy: (text: string, label: string) => void;
}

export function PresetsSection({ onCopy }: PresetsSectionProps) {
  const [activeId, setActiveId] = useState<string>(PRESETS[0].id);
  const activePreset = PRESETS.find((p) => p.id === activeId) ?? PRESETS[0];
  const formattedJson = JSON.stringify(activePreset.json, null, 2);

  return (
    <section className="section section--subtle" id="presets">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Ready Out of the Box</span>
          <h2 className="section-title">Four curated presets included on first launch.</h2>
          <p className="section-lead">
            Start playing immediately with built-in profiles from{' '}
            <code>engine/src/presets.rs</code>, or inspect and copy their clean JSON schema as a
            starting point for your own custom setup.
          </p>
        </div>

        <div className="presets-layout">
          <div className="preset-list" id="preset-list" role="tablist" aria-label="Built-in OpenWASD Presets">
            {PRESETS.map((preset) => {
              const isCurrent = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  id={`preset-btn-${preset.id}`}
                  role="tab"
                  aria-selected={isCurrent}
                  className={`preset-item${isCurrent ? ' is-active' : ''}`}
                  onClick={() => setActiveId(preset.id)}
                >
                  <div className="preset-item-top">
                    <span className="preset-item-title">{preset.name}</span>
                    <span className="preset-item-target">{preset.targetLabel}</span>
                  </div>
                  <p className="preset-item-desc">{preset.desc}</p>
                </button>
              );
            })}
          </div>

          <div className="preset-inspector-card" aria-live="polite">
            <div className="preset-inspector-head">
              <div>
                <h3 id="preset-title">{activePreset.name}</h3>
                <span id="preset-id">
                  id: {activePreset.id} · {activePreset.targetLabel}
                </span>
              </div>
              <button
                type="button"
                className="btn btn--secondary btn--sm"
                id="copy-preset-json-btn"
                onClick={() => onCopy(formattedJson, `Copied ${activePreset.id}.json`)}
              >
                Copy JSON
              </button>
            </div>

            <div className="preset-inspector-body">
              <div className="preset-binding-grid" id="preset-binding-grid">
                {activePreset.highlights.map((h) => (
                  <div key={h.k} className="binding-chip">
                    <span className="binding-chip-in">{h.k}</span>
                    <span className="binding-chip-out">{h.v}</span>
                  </div>
                ))}
              </div>
              <pre className="json-preview">
                <code id="preset-json-code">{formattedJson}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
