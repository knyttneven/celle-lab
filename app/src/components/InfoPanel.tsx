import type { CellModel } from '../data/models';

interface Props {
  model: CellModel;
}

const DIFFICULTY_LABEL: Record<string, string> = {
  ungdomsskole: 'Ungdomsskole',
  vg1: 'Vg1',
  'vg2-vg3': 'Vg2–Vg3',
};

export function InfoPanel({ model }: Props) {
  return (
    <aside className="info-panel" style={{ '--accent': model.accent } as React.CSSProperties}>
      <section className="info-card hero-card">
        <header>
          <span className="card-eyebrow">Fokus denne økt</span>
          <h2>{model.nameNo}</h2>
          <p className="info-tagline">{model.subtitle}</p>
        </header>
        <dl className="info-grid">
          <div>
            <dt>Kategori</dt>
            <dd>{model.category}</dd>
          </div>
          <div>
            <dt>Størrelse</dt>
            <dd>{model.size}</dd>
          </div>
          <div>
            <dt>Finnes i</dt>
            <dd>{model.foundIn}</dd>
          </div>
          <div>
            <dt>Synlig i lysmikroskop</dt>
            <dd>
              <span className={`pill ${model.visibleInLM.startsWith('Ja') ? 'on' : 'off'}`}>
                {model.visibleInLM}
              </span>
            </dd>
          </div>
          <div>
            <dt>Nivå</dt>
            <dd>
              <span className="pill level">{DIFFICULTY_LABEL[model.difficulty]}</span>
            </dd>
          </div>
        </dl>
      </section>

      <section className="info-card">
        <span className="card-eyebrow">Om cellen</span>
        <p className="info-description">{model.description}</p>
      </section>

      <section className="info-card">
        <span className="card-eyebrow">Viktige strukturer</span>
        <ul className="feature-list">
          {model.features.map((f) => (
            <li key={f.name}>
              <span className="feature-dot" />
              <div>
                <div className="feature-name">{f.name}</div>
                <div className="feature-detail">{f.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="info-card">
        <span className="card-eyebrow">Organeller</span>
        <ul className="organelle-list">
          {model.organelles.map((o) => (
            <li key={o.id} className="organelle-item">
              <div className="organelle-header">
                <span className="organelle-name">{o.nameNo}</span>
                <span className="organelle-en">{o.nameEn}</span>
              </div>
              <p className="organelle-analogy">{o.analogy}</p>
              <ul className="organelle-facts">
                {o.facts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="info-card fun-card">
        <span className="card-eyebrow">Visste du at…</span>
        <p className="fun-text">{model.funFact}</p>
      </section>

      <section className="info-card occur-card">
        <span className="card-eyebrow">Utbredelse og habitat</span>
        <p>{model.whereItOccurs.text}</p>
        <div className="habitat">{model.whereItOccurs.habitat}</div>
      </section>

      <section className="info-card">
        <span className="card-eyebrow">Læreplanen</span>
        <p className="curriculum-text">{model.curriculumGoal}</p>
      </section>
    </aside>
  );
}
