import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import ThemeToggle from '../components/ThemeToggle.jsx';
import { SiteFooter } from '../components/ProjectParts.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import '../styles/home.css';

const PHRASES = ['Frontend Developer', 'UI Engineer', 'JavaScript Learner', 'Building cool things'];
const FORMSPREE_URL = 'https://formspree.io/f/xlgwajjg';

const skills = [
  { icon: '🌐', name: 'HTML5', level: 'Solid', fill: 100 },
  { icon: '🎨', name: 'CSS3', level: 'Solid', fill: 100 },
  { icon: '⚡', name: 'JavaScript', level: 'Completed ✓', fill: 100, done: true },
  { icon: '⚛️', name: 'React', level: 'Completed ✓', fill: 100, done: true },
  { icon: '📐', name: 'Responsive Design', level: 'Comfortable', fill: 100 },
  { icon: '🔧', name: 'Git & GitHub', level: 'Comfortable', fill: 100 },
  { icon: '🎭', name: 'Flexbox & Grid', level: 'Solid', fill: 78 },
  { icon: '🚂', name: 'Express.js', level: 'Intermediate', fill: 60 },
  { icon: '🍃', name: 'MongoDB', level: 'Intermediate', fill: 60 },
  { icon: '📮', name: 'Postman', level: 'Intermediate', fill: 60 },
  { icon: '✏️', name: 'Figma', level: 'Familiar', fill: 55 },
  { icon: '⚙️', name: 'VS Code', level: 'Daily Driver', fill: 90 },
];

const projects = [
  {
    num: '01',
    title: 'EAO Bank',
    to: '/projects/portfolio',
    desc: 'This is a demo banking web application that simulates essential digital banking operations, including user authentication, account management, deposits, fund transfers, and transaction tracking. Built with modern web technologies, it demonstrates practical implementation of financial services and secure user interactions.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Firestore'],
  },
  {
    num: '02',
    title: 'Landing Page Clone',
    to: '/projects/landing-clone',
    desc: 'I rebuilt a modern SaaS landing page to match the original design as closely as possible. While working on it, I practiced creating responsive layouts, adding smooth CSS animations, and making sure it works properly across different browsers.',
    tags: ['HTML5', 'CSS3', 'Responsive'],
  },
  {
    num: '03',
    title: 'JS Mini Projects',
    to: '/projects/js-mini',
    desc: 'A collection of JavaScript practice projects and mini apps — including a to-do list, a Windows-style calculator, and a countdown timer. Each project helped me strengthen my logic and improve my DOM manipulation skills, one step at a time.',
    tags: ['JavaScript', 'DOM', 'Logic'],
  },
];

const socials = [
  { icon: '✉', label: 'E-mail', href: 'mailto:eaocreates@gmail.com' },
  { icon: '⌥', label: 'GitHub', href: 'https://github.com/ParaCetaMol00' },
  { icon: 'in', label: 'LinkedIn', href: 'https://www.linkedin.com/in/emmanuel-oyewole-1467a8172' },
  { icon: '𝕏', label: 'Twitter / X', href: 'https://twitter.com/eaocodes' },
];

// ── Typing animation ──────────────────────────────────────────
function useTyped(phrases) {
  const [text, setText] = useState('');
  useEffect(() => {
    let pi = 0, ci = 0, deleting = false, timer;
    const tick = () => {
      const phrase = phrases[pi];
      if (!deleting) {
        ci += 1;
        setText(phrase.slice(0, ci));
        if (ci === phrase.length) { deleting = true; timer = setTimeout(tick, 1800); return; }
        timer = setTimeout(tick, 80);
      } else {
        ci -= 1;
        setText(phrase.slice(0, ci));
        if (ci === 0) { deleting = false; pi = (pi + 1) % phrases.length; timer = setTimeout(tick, 400); return; }
        timer = setTimeout(tick, 40);
      }
    };
    timer = setTimeout(tick, 1200);
    return () => clearTimeout(timer);
  }, [phrases]);
  return text;
}

function HomeNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`home-nav${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-logo">EAO</div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <ThemeToggle />
    </nav>
  );
}

// Whole card navigates to the project page; inner links keep working on their own.
function ProjectCard({ project, delay }) {
  const navigate = useNavigate();
  const go = () => navigate(project.to);
  const stop = (e) => e.stopPropagation();

  return (
    <Reveal
      className="project-card"
      delay={delay}
      role="link"
      tabIndex={0}
      onClick={go}
      onKeyDown={(e) => { if (e.key === 'Enter' && e.target === e.currentTarget) go(); }}
    >
      <div className="card-num">{project.num}</div>
      <div className="project-title">{project.title}</div>
      <div className="project-desc">{project.desc}</div>
      <div className="project-tags">
        {project.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
      </div>
      <div className="project-links">
        <a href="#" target="_blank" rel="noreferrer" onClick={stop}>Live ↗</a>
        <a href="#" target="_blank" rel="noreferrer" onClick={stop}>GitHub ↗</a>
      </div>
      <div className="project-card-hint">View Project →</div>
    </Reveal>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus('sending');
    try {
      const res = await fetch(FORMSPREE_URL, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
      });
      if (!res.ok) throw new Error('Failed');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
    setTimeout(() => setStatus('idle'), 4000);
  }

  const label = { idle: 'Send Message', sending: 'Sending...', sent: '✓ Message Sent!', error: '✗ Failed. Try again' }[status];
  const background = status === 'sent' ? '#22c55e' : status === 'error' ? '#ef4444' : undefined;

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="cf-name">Name</label>
        <input id="cf-name" type="text" name="name" placeholder="Your name" required />
      </div>
      <div className="form-field">
        <label htmlFor="cf-email">Email</label>
        <input id="cf-email" type="email" name="email" placeholder="your@email.com" required />
      </div>
      <div className="form-field">
        <label htmlFor="cf-message">Message</label>
        <textarea id="cf-message" rows={5} name="message" placeholder="Tell me what's on your mind..." required />
      </div>
      <div className="form-submit">
        <button type="submit" disabled={status !== 'idle'} style={{ background }}>{label}</button>
      </div>
    </form>
  );
}

export default function Home() {
  useDocumentTitle('Emmanuel Ayodeji Oyewole — Frontend Developer');
  const typed = useTyped(PHRASES);

  return (
    <div className="home-page">
      <HomeNav />

      {/* HERO */}
      <section id="hero">
        <div className="hero-bg-circle c1"></div>
        <div className="hero-bg-circle c2"></div>
        <div className="hero-content">
          <div className="hero-tag">Available for opportunities</div>
          <h1 className="hero-name">
            Emmanuel<br />
            <span>Ayodeji</span><br />
            Oyewole
          </h1>
          <p className="hero-role">
            &gt; <span className="typed-text">{typed}</span><span className="cursor-blink"></span>
          </p>
          <p className="hero-desc">
            I build clean, performant, and thoughtful user interfaces. Currently sharpening my craft in frontend engineering — turning designs into living, breathing web experiences.
          </p>
          <div className="hero-ctas">
            <a href="#projects" className="btn-primary">View My Work</a>
            <a href="#contact" className="btn-secondary">Get In Touch</a>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-line"></div>
          <span>Scroll</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <Reveal className="about-text">
          <div className="section-label">01 — About Me</div>
          <h2 className="section-title">Building With<br /><span>Purpose</span></h2>
          <p>
            I’m <strong>Emmanuel Ayodeji Oyewole</strong>, a fullstack developer who currently focuses more on frontend development. I enjoy bringing designs to life — turning ideas into clean, functional interfaces where creativity meets code.
          </p>
          <p>
            I really care about creating great <strong>user experiences, writing clean and maintainable code</strong>, and building interfaces that don’t just work — but actually feel good to use.
            <br /><br />
            Right now, I’m focused on sharpening my JavaScript skills and growing deeper in the modern frontend ecosystem.
          </p>
          <div className="about-stats">
            <div className="stat"><div className="stat-num">100%</div><div className="stat-label">Commitment</div></div>
            <div className="stat"><div className="stat-num">∞</div><div className="stat-label">Curiosity</div></div>
            <div className="stat"><div className="stat-num">JS</div><div className="stat-label">Current Focus</div></div>
            <div className="stat"><div className="stat-num">0→1</div><div className="stat-label">Builder</div></div>
          </div>
        </Reveal>

        <Reveal className="about-photo-col" delay={1}>
          <div className="about-photo">
            <img src="/Images/Passport.jpg" alt="Emmanuel Ayodeji Oyewole" />
          </div>
          <span className="about-photo-name">Emmanuel A. Oyewole</span>
        </Reveal>

        <Reveal className="about-visual" delay={2}>
          <div className="about-code-block">
            <span className="code-line"><span className="c-comment">// Emmanuel.js</span></span>
            <span className="code-line">&nbsp;</span>
            <span className="code-line"><span className="c-key">const</span> developer <span className="c-bracket">{'= {'}</span></span>
            <span className="code-line">&nbsp;name: <span className="c-string">"Emmanuel Oyewole"</span>,</span>
            <span className="code-line">&nbsp;role: <span className="c-string">"Frontend Developer"</span>,</span>
            <span className="code-line">&nbsp;location: <span className="c-string">"Nigeria 🇳🇬"</span>,</span>
            <span className="code-line">&nbsp;</span>
            <span className="code-line">&nbsp;currentlyLearning: <span className="c-bracket">[</span></span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"TypeScript"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Express.js"</span>,</span>
            <span className="code-line">&nbsp;<span className="c-bracket">]</span>,</span>
            <span className="code-line">&nbsp;</span>
            <span className="code-line">&nbsp;values: <span className="c-bracket">[</span></span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Clean code"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Great UX"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Continuous learning"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Collaboration"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Problem solving"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Attention to detail"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Empathy"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Creativity"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Adaptability"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Open-mindedness"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Patience"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Collaboration"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Continuous improvement"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Problem-solving"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Teamwork"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Communication"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Creativity"</span>,</span>
            <span className="code-line">&nbsp;&nbsp;<span className="c-string">"Continuous growth"</span>,</span>
            <span className="code-line">&nbsp;<span className="c-bracket">]</span>,</span>
            <span className="code-line">&nbsp;</span>
            <span className="code-line">&nbsp;availableForWork: <span className="c-num">true</span>,</span>
            <span className="code-line"><span className="c-bracket">{'}'}</span></span>
          </div>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills">
        <Reveal className="section-label">02 — Skills</Reveal>
        <Reveal as="h2" className="section-title" delay={1}>My <span>Toolkit</span></Reveal>
        <div className="skills-grid">
          {skills.map((s, i) => (
            <Reveal
              key={s.name}
              className={`skill-card${s.done ? ' done' : ''}`}
              delay={(i % 3) + 1}
              threshold={0.3}
            >
              <div className="skill-icon">{s.icon}</div>
              <div className="skill-name">{s.name}</div>
              <div className="skill-level">{s.level}</div>
              <div className="skill-bar"><div className="skill-bar-fill" style={{ '--fill': `${s.fill}%` }}></div></div>
            </Reveal>
          ))}
        </div>
        {/* <Reveal className="skills-note"> */}
          {/* <div className="dot-amber"></div> */}
          {/* <span>JavaScript and React completed — now building out the backend with Express.js, MongoDB and Postman</span> */}
        {/* </Reveal> */}
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <Reveal className="section-label">03 — Projects</Reveal>
        <Reveal as="h2" className="section-title" delay={1}>Selected <span>Work</span></Reveal>
        <div className="projects-grid">
          {projects.map((p, i) => <ProjectCard key={p.num} project={p} delay={i + 1} />)}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <Reveal>
          <div className="section-label">04 — Contact</div>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p className="contact-desc">
            Whether you have an opportunity, a project idea, or just want to say hi — my inbox is open. I'm currently open to frontend roles and collaborations.
          </p>
          <div className="contact-socials">
            {socials.map((s) => (
              <a key={s.label} href={s.href} className="social-link" target="_blank" rel="noreferrer">
                <span>{s.icon}</span> {s.label}
                <span className="arrow">↗</span>
              </a>
            ))}
          </div>
        </Reveal>
        <Reveal delay={2}>
          <ContactForm />
        </Reveal>
      </section>

      <footer className="site-footer">
        <p>© 2025 <span>Emmanuel Ayodeji Oyewole</span>. Designed &amp; Built with care.</p>
        <p>Frontend Developer <span>✦</span> Nigeria</p>
      </footer>
    </div>
  );
}
