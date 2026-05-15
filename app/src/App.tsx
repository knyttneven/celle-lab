import { useEffect, useMemo, useState } from 'react';
import { DEFAULT_MODEL_ID, MODELS } from './data/models';
import { Sidebar } from './components/Sidebar';
import { ModelViewer } from './components/ModelViewer';
import { InfoPanel } from './components/InfoPanel';
import { CreditsButton } from './components/Credits/Credits';
import { getLoadEntry, loadModel, preloadModel } from './lib/modelLoader';
import './app.css';

function App() {
  const [activeId, setActiveId] = useState<string>(DEFAULT_MODEL_ID);
  const activeModel = useMemo(
    () => MODELS.find((m) => m.id === activeId) ?? MODELS[0],
    [activeId]
  );

  // Last inn standardmodellen med en gang, forhåndslast resten seriellt etter 5s eller ferdig.
  useEffect(() => {
    let cancelled = false;

    const firstEntry = loadModel(activeModel.modelUrl, {
      fileSize: activeModel.fileSize,
    });

    let started = false;
    const queueOthers = () => {
      if (cancelled || started) return;
      started = true;
      const queue = MODELS.filter((m) => m.id !== activeModel.id);
      let i = 0;
      const next = () => {
        if (cancelled || i >= queue.length) return;
        const m = queue[i++];
        preloadModel(m.modelUrl, { fileSize: m.fileSize });
        const entry = getLoadEntry(m.modelUrl);
        entry?.promise.finally(() => {
          if (cancelled) return;
          setTimeout(next, 120);
        });
      };
      next();
    };

    const timer = setTimeout(queueOthers, 5000);
    firstEntry.promise
      .then(() => {
        clearTimeout(timer);
        queueOthers();
      })
      .catch(() => {
        clearTimeout(timer);
        queueOthers();
      });

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
    // Kjøres bare ved montering — modellbytte starter ikke køen på nytt
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">Hopp til innhold</a>
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 48 48" width="36" height="36">
              <defs>
                <radialGradient id="bm" cx="50%" cy="45%" r="55%">
                  <stop offset="0%" stopColor="#c8e6a0" />
                  <stop offset="55%" stopColor="#7fb069" />
                  <stop offset="100%" stopColor="#3f6b3a" />
                </radialGradient>
              </defs>
              <circle cx="24" cy="24" r="22" fill="url(#bm)" />
              <circle cx="24" cy="24" r="7" fill="#5c2a8c" opacity="0.85" />
              <circle cx="14" cy="16" r="2.4" fill="#f1c40f" opacity="0.85" />
              <circle cx="34" cy="14" r="1.8" fill="#e67e22" opacity="0.85" />
              <circle cx="34" cy="32" r="2.2" fill="#1e88e5" opacity="0.85" />
              <circle cx="14" cy="34" r="1.9" fill="#c0392b" opacity="0.85" />
            </svg>
          </div>
          <div>
            <h1 className="brand-title">Celle-laboratoriet</h1>
            <p className="brand-tagline">
              <span className="brand-pen">Under mikroskopet — se livet på nært hold</span>
              <span className="brand-sep">·</span>
              <span>Norsk cellebiologi i 3D</span>
            </p>
          </div>
        </div>
        <div className="topbar-meta">
          <span className="meta-pill">norsk v1.0</span>
          <span className="meta-text">3D-rotasjon · Biologi på norsk</span>
        </div>
      </header>

      <main id="main-content" className="layout">
        <Sidebar models={MODELS} activeId={activeId} onSelect={setActiveId} />

        <section
          className="stage"
          aria-label={`3D-visning av ${activeModel.nameNo}`}
          style={{ '--accent': activeModel.accent } as React.CSSProperties}
        >
          <ModelViewer key={activeModel.id} model={activeModel} />
        </section>

        <InfoPanel model={activeModel} />
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Celle-laboratoriet · Til bruk i undervisning og formidling</span>
        <CreditsButton />
      </footer>
    </div>
  );
}

export default App;
