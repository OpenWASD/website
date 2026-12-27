import { useState } from 'react';
import { CONTROLLERS } from '../data/openwasdData';

export function ControllersBand() {
  const [selectedId, setSelectedId] = useState<string>(CONTROLLERS[0].id);
  const selected = CONTROLLERS.find((c) => c.id === selectedId) ?? CONTROLLERS[0];

  return (
    <section className="section section--subtle" id="controllers">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">Universal Controller Input</span>
          <h2 className="section-title">Bring the controller you already love.</h2>
          <p className="section-lead">
            Dedicated raw HID protocol decoders unlock bonus buttons and dual-motor rumble on
            Google Stadia, DualSense, and DualShock 4, backed by universal <code>gilrs</code> and
            Linux <code>evdev</code> support for every other USB or Bluetooth gamepad.
          </p>
        </div>

        <div className="controller-grid" id="controller-grid" role="tablist" aria-label="Supported Controllers">
          {CONTROLLERS.map((ctrl) => {
            const isActive = ctrl.id === selected.id;
            return (
              <button
                key={ctrl.id}
                type="button"
                id={`ctrl-card-${ctrl.id}`}
                role="tab"
                aria-selected={isActive}
                className={`controller-card${isActive ? ' is-active' : ''}`}
                onClick={() => setSelectedId(ctrl.id)}
              >
                <div className="controller-card-top">
                  <span className="controller-tag">{ctrl.tag}</span>
                  <span className="controller-dot" aria-hidden="true" />
                </div>
                <h3 className="controller-name">{ctrl.name}</h3>
                <p className="controller-sub">{ctrl.sub}</p>
              </button>
            );
          })}
        </div>

        <div className="controller-detail-bar" id="controller-detail-bar" aria-live="polite">
          <div>
            <div className="detail-col-label">Selected Hardware</div>
            <div className="detail-col-value" id="ctrl-detail-name">
              {selected.name}
            </div>
          </div>
          <div>
            <div className="detail-col-label">VID : PID / Transport</div>
            <div className="detail-col-value detail-col-value--mono" id="ctrl-detail-vid">
              {selected.vidPid}
            </div>
          </div>
          <div>
            <div className="detail-col-label">Input Pipeline</div>
            <div className="detail-col-value" id="ctrl-detail-decoder">
              {selected.decoder}
            </div>
          </div>
          <div>
            <div className="detail-col-label">First-Class Extras</div>
            <div className="detail-col-value" id="ctrl-detail-extras">
              {selected.extras}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
