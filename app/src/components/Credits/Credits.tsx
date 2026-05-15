import { useState } from 'react';
import './Credits.css';

export function CreditsButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className="credits-trigger"
        onClick={() => setOpen(true)}
        aria-label="Vis kilder og lisenser"
      >
        Kilder
      </button>
      {open && <CreditsModal onClose={() => setOpen(false)} />}
    </>
  );
}

function CreditsModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="credits-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Kilder og lisenser">
      <div className="credits-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="credits-close" onClick={onClose} aria-label="Lukk">✕</button>
        <h2 className="credits-title">Kilder og lisenser</h2>

        <section className="credits-section">
          <h3>3D-modeller</h3>
          <ul>
            <li>
              <strong>GordenSun</strong> —{' '}
              <a href="https://github.com/GordenSun/LearningCell" target="_blank" rel="noopener noreferrer">
                LearningCell
              </a>
              <span className="credits-desc">Plantecelle, dyrecelle, hvit blodcelle, nervecelle, DNA-dobbeltspiral</span>
            </li>
            <li>
              <strong>NIH 3D Print Exchange</strong> —{' '}
              <a href="https://3d.nih.gov" target="_blank" rel="noopener noreferrer">
                3d.nih.gov
              </a>
              <span className="credits-desc">
                Bakterie (3DPX-010752), dyrecelle-NIH (3DPX-015797), nervecelle-NIH (3DPX-015796) — Public Domain
              </span>
            </li>
            <li>
              <strong>cclank (lanshu)</strong> —{' '}
              <a href="https://github.com/cclank/cell-architecture-studio" target="_blank" rel="noopener noreferrer">
                cell-architecture-studio
              </a>
              <span className="credits-desc">
                NIH-modellreferanser oppdaget her. Original visuell retning: @DilumSanjaya — MIT-lisens (kode)
              </span>
            </li>
          </ul>
        </section>

        <section className="credits-section">
          <h3>Teknisk inspirasjon</h3>
          <ul>
            <li>
              Streaming GLB-laster og Draco-oppsett tilpasset fra{' '}
              <a href="https://github.com/GordenSun/LearningCell" target="_blank" rel="noopener noreferrer">
                GordenSun/LearningCell
              </a>
            </li>
          </ul>
        </section>

        <p className="credits-full">
          <a href="https://github.com/knyttneven/celle-lab/blob/main/CREDITS.md" target="_blank" rel="noopener noreferrer">
            Fullstendig lisensoversikt i CREDITS.md →
          </a>
        </p>
      </div>
    </div>
  );
}
