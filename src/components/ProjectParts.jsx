import { Link } from 'react-router-dom';
import Reveal from './Reveal.jsx';
import ThemeToggle from './ThemeToggle.jsx';

export function ProjectNav() {
  return (
    <nav className="project-nav">
      <Link to="/" className="nav-logo">EAO</Link>
      <ThemeToggle />
      <Link to="/" className="back-btn"><span className="arrow">←</span> Back to Portfolio</Link>
    </nav>
  );
}

// glow: 'tr' | 'tl' | 'br' (position of the amber glow)
export function ProjectHero({ num, title, meta, glow = 'tr' }) {
  return (
    <div className="project-hero">
      <div className={`hero-glow glow-${glow}`}></div>
      <div className="project-hero-content">
        <div className="project-num">Project {num}</div>
        <h1>{title[0]}<br /><span>{title[1]}</span></h1>
        <div className="project-meta">
          {meta.map((m) => (
            <div className="meta-item" key={m.label}>
              <span className="meta-label">{m.label}</span>
              <span className="meta-value" style={m.accent ? { color: 'var(--amber)' } : undefined}>{m.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// sections: [{ label, items: [string] }]
export function InfoGrid({ children, sections, delay = 1 }) {
  return (
    <Reveal className="info-grid" delay={delay}>
      <div className="info-block">{children}</div>
      <div className="sidebar">
        {sections.map((s) => (
          <div className="sidebar-section" key={s.label}>
            <div className="sidebar-label">{s.label}</div>
            <div className="tech-list">
              {s.items.map((item) => (
                <div className="tech-item" key={item}><span className="tech-dot"></span> {item}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

// items: [{ icon, title, desc }]
export function Highlights({ items }) {
  return (
    <Reveal className="highlights">
      <h2>Key Features</h2>
      <div className="highlight-grid">
        {items.map((h) => (
          <div className="highlight-card" key={h.title}>
            <div className="highlight-icon">{h.icon}</div>
            <div className="highlight-title">{h.title}</div>
            <div className="highlight-desc">{h.desc}</div>
          </div>
        ))}
      </div>
    </Reveal>
  );
}

export function ProjectCTA({ title = 'See It Live', text, primary = 'Live Demo ↗', secondary = 'GitHub ↗' }) {
  return (
    <Reveal className="project-cta">
      <div className="cta-text">
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
      <div className="cta-links">
        <a href="#" className="btn-primary" target="_blank" rel="noreferrer">{primary}</a>
        <a href="#" className="btn-ghost" target="_blank" rel="noreferrer">{secondary}</a>
      </div>
    </Reveal>
  );
}

export function SiteFooter({ project }) {
  return (
    <footer className="site-footer">
      <p>© 2026 <span>Emmanuel Ayodeji Oyewole</span></p>
      {project && <p>Project <span>{project} / 03</span></p>}
    </footer>
  );
}
