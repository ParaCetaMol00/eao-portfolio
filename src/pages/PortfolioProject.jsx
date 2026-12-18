import Reveal from '../components/Reveal.jsx';
import { ProjectNav, ProjectHero, InfoGrid, Highlights, ProjectCTA, SiteFooter } from '../components/ProjectParts.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import '../styles/project.css';

const meta = [
  { label: 'Type', value: 'Personal Project' },
  { label: 'Status', value: '✦ Live', accent: true },
  { label: 'Year', value: '2025' },
  { label: 'Role', value: 'Designer & Developer' },
];

const sections = [
  { label: 'Tech Stack', items: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Google Fonts', 'CSS Animations'] },
  { label: 'Concepts Used', items: ['IntersectionObserver', 'requestAnimationFrame', 'CSS Variables', 'Responsive Design'] },
];

const highlights = [
  { icon: '🖱', title: 'Custom Cursor', desc: 'A trailing cursor ring built with requestAnimationFrame for buttery smooth movement and hover state reactions.' },
  { icon: '✍️', title: 'Typing Animation', desc: 'A custom typewriter effect that cycles through roles — built without any external library, just a recursive setTimeout loop.' },
  { icon: '📜', title: 'Scroll Reveals', desc: 'Every section animates into view using IntersectionObserver — performant, no scroll event listeners needed.' },
  { icon: '📱', title: 'Fully Responsive', desc: 'Works cleanly across all screen sizes. Layout shifts from multi-column grids to stacked single-column on mobile.' },
  { icon: '⚡', title: 'Zero Dependencies', desc: 'No frameworks, no npm packages. Pure HTML, CSS, and JS — keeping it lean, fast, and educational.' },
  { icon: '🎨', title: 'Design System', desc: 'A consistent amber/dark theme using CSS variables throughout — making future color tweaks a one-line change.' },
];

export default function PortfolioProject() {
  useDocumentTitle('Personal Portfolio — Emmanuel Oyewole');

  return (
    <>
      <ProjectNav />
      <ProjectHero num="01" title={['Personal', 'Portfolio']} meta={meta} glow="tr" />

      <div className="project-body">
        <Reveal className="screenshots">
          <div className="screenshot-main">
            <img className="screenshot-media" src="/Images/eao-homepage.png" alt="EAO Bank — homepage" />
            <div className="screenshot-placeholder">
              {/* <div className="icon">🖼</div>
              <p>Main Screenshot</p>
              <span>Replace with your actual screenshot — recommended: 1280×720px</span> */}
            </div>
          </div>
          <div className="screenshot-thumbs">
            <div className="screenshot-thumb"><img src="/Images/eao-dashboard.png" alt="Dashboard" /></div>
            <div className="screenshot-thumb"><img src="/Images/eao-transferpage.png" alt="Transfer page" /></div>
            <div className="screenshot-thumb"><img src="/Images/eao-loanpage.png" alt="Loan page" /></div>
          </div>
        </Reveal>

        <InfoGrid sections={sections}>
          <h2>About This Project</h2>
          <p>
          <strong>EAO Bank </strong> is a demo digital banking application built to explore how modern banking platforms work behind the scenes. The goal was to create a functional banking experience where users can manage accounts, perform demo deposits and transfers, and monitor their transaction history.
          </p>
          <p>
            One of the key challenges was implementing authentication and managing financial data using <strong>Firebase Authentication</strong> and <strong>Cloud Firestore</strong>. I also worked on building an admin dashboard with user management and support ticket functionality.
          </p>
          <p>
            I focused on making the application practical and interactive, with features that demonstrate real-world banking workflows while keeping all transactions within a demo environment.
          </p>

          <h2>What I Learned</h2>
          <p>
            Building EAO Bank helped me understand how different parts of a full-stack application work together. I gained practical experience with <strong>Firebase Authentication</strong>, <strong>Cloud Firestore</strong> database operations, and <strong>User Access Management</strong>.
          </p>
          <p>
            I also improved my understanding of handling user data, structuring application logic, managing state, and building interactive dashboards. Most importantly, I learned how to approach a project from a real-world perspective, where functionality, data management, and user experience all matter.
          </p>
        </InfoGrid>

        <Highlights items={highlights} />
        <ProjectCTA text="Check out the live site or dig into the source code on GitHub." />
      </div>

      <SiteFooter project="01" />
    </>
  );
}
