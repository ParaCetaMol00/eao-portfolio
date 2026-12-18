import { Link } from 'react-router-dom';
import Reveal from '../components/Reveal.jsx';
import { ProjectNav, ProjectHero, ProjectCTA, SiteFooter } from '../components/ProjectParts.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import '../styles/project.css';

const meta = [
  { label: 'Type', value: 'Learning Collection' },
  { label: 'Status', value: '✦ Ongoing', accent: true },
  { label: 'Year', value: '2025' },
  { label: 'Role', value: 'Developer' },
];

// `to` = page inside this React app, otherwise the card links to `href`
const miniProjects = [
  { num: '01', title: 'To-Do List App', href: '#', concepts: ['DOM', 'Events', 'localStorage'],
    desc: 'Add, complete, and delete tasks. Data persists in localStorage. First real taste of DOM manipulation and event listeners.' },
  { num: '02', title: 'Quiz App', href: '#', concepts: ['Arrays', 'setTimeout', 'Conditionals'],
    desc: 'A multiple-choice quiz with score tracking, a timer per question, and a results screen. Taught me array logic and conditional rendering.' },
  { num: '03', title: 'Countdown Timer', href: '#', concepts: ['setInterval', 'Date API', 'DOM Updates'],
    desc: 'Set a target date and watch it count down in real time. Built with setInterval, Date objects, and live DOM updates every second.' },
  { num: '04', title: 'Windows Calculator', to: '/calculator', concepts: ['Events', 'State', 'Logic'],
    desc: 'A responsive Windows-style calculator with memory keys and a history panel.' },
  { num: '05', title: 'Student Registry', to: '/student-registry', concepts: ['DOM', 'localStorage', 'Search'],
    desc: 'Enroll, search and remove students. Records persist in localStorage.' },
];

const concepts = ['DOM Manipulation', 'Function & Event Listeners', 'Arrays & Loops', 'localStorage', 'Timers (setTimeout/Interval)', 'Date Object'];
const comingNext = ['Fetch API', 'Async / Await', 'Promises'];

const roadmap = [
  { name: 'Variables, Data Types & Operators', done: true },
  { name: 'Functions & Scope', done: true },
  { name: 'DOM Manipulation', done: true },
  { name: 'Arrays, Objects & Loops', done: true },
  { name: 'Async JavaScript (Promises, Async/Await)', label: 'Up Next' },
  { name: 'Fetch API & Working with REST APIs', label: 'Upcoming' },
  { name: 'ES6+ Features & Modern JS', label: 'Upcoming' },
  { name: 'React.js Fundamentals', label: 'Future' },
];

function TechList({ label, items }) {
  return (
    <div className="sidebar-section">
      <div className="sidebar-label">{label}</div>
      <div className="tech-list">
        {items.map((i) => <div className="tech-item" key={i}><span className="tech-dot"></span> {i}</div>)}
      </div>
    </div>
  );
}

export default function JsMini() {
  useDocumentTitle('JS Mini Projects — Emmanuel Oyewole');

  return (
    <>
      <ProjectNav />
      <ProjectHero num="03" title={['JS Mini', 'Projects']} meta={meta} glow="br" />

      <div className="project-body">
        <Reveal className="screenshots">
          <div className="screenshot-main">
            <video
              className="screenshot-media"
              src="/Multimedia/Videos/Student Registry - Google Chrome 2026-03-01 14-21-27.mp4"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="screenshot-thumbs">
            <div className="screenshot-thumb">To-Do App</div>
            <div className="screenshot-thumb">Quiz App</div>
            <div className="screenshot-thumb">Countdown</div>
          </div>
        </Reveal>

        <Reveal className="mini-projects" delay={1}>
          <h2>The Collection</h2>
          <div className="mini-grid">
            {miniProjects.map((p) => (
              <div className="mini-card" key={p.num}>
                <div className="mini-card-num">{p.num}</div>
                <div className="mini-card-title">{p.title}</div>
                <div className="mini-card-desc">{p.desc}</div>
                <div className="mini-card-concepts">
                  {p.concepts.map((c) => <span className="concept-tag" key={c}>{c}</span>)}
                </div>
                {p.to
                  ? <Link to={p.to} className="mini-card-link">View Live →</Link>
                  : <a href={p.href} className="mini-card-link" target="_blank" rel="noreferrer">View Live ↗</a>}
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="info-grid" delay={2}>
          <div className="info-block">
            <h2>About This Collection</h2>
            <p>
              Rather than just reading about JavaScript, I build things. This collection represents my <strong>learning-by-doing</strong> approach — every mini project targets a specific concept I want to understand deeply, not just skim.
            </p>
            <p>
              Each project is intentionally small enough to finish in a day or two, but complex enough to force me to <strong>look things up, make mistakes, and figure things out</strong>. That cycle is the real learning.
            </p>
            <p>
              As I progress through JavaScript — from DOM manipulation into async programming, APIs, and eventually frameworks — <strong>this collection will keep growing</strong>.
            </p>
            <h2 className="spaced">My Approach</h2>
            <p>
              I build each project first, then refactor. The first pass is about making it <strong>work</strong>. The second pass is about making it <strong>clean</strong>. This habit is already making me a more thoughtful developer.
            </p>
          </div>
          <div className="sidebar">
            <TechList label="Concepts Covered" items={concepts} />
            <TechList label="Coming Next" items={comingNext} />
          </div>
        </Reveal>

        <Reveal className="progress-tracker">
          <h2>JS Learning Roadmap</h2>
          <div className="progress-list">
            {roadmap.map((r) => (
              <div className={`progress-item${r.done ? ' active' : ''}`} key={r.name}>
                <div className={`progress-status ${r.done ? 'done' : 'todo'}`}>{r.done ? '✓' : '○'}</div>
                <div className="progress-item-name">{r.name}</div>
                <div className={`progress-item-label ${r.done ? 'label-done' : 'label-todo'}`}>{r.done ? 'Done' : r.label}</div>
              </div>
            ))}
          </div>
        </Reveal>

        <ProjectCTA
          title="See The Collection"
          text="All mini projects are live and open source on GitHub."
          primary="View All ↗"
        />
      </div>

      <SiteFooter project="03" />
    </>
  );
}
