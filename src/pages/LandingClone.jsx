import Reveal from '../components/Reveal.jsx';
import { ProjectNav, ProjectHero, InfoGrid, Highlights, ProjectCTA, SiteFooter } from '../components/ProjectParts.jsx';
import useDocumentTitle from '../hooks/useDocumentTitle.js';
import '../styles/project.css';

const meta = [
  { label: 'Type', value: 'Practice Project' },
  { label: 'Status', value: '✦ Complete', accent: true },
  { label: 'Year', value: '2025' },
  { label: 'Role', value: 'Frontend Developer' },
];

const sections = [
  { label: 'Tech Stack', items: ['HTML5', 'CSS3', 'Flexbox', 'CSS Grid', 'Media Queries'] },
  { label: 'Focus Areas', items: ['Pixel Accuracy', 'Responsiveness', 'Hover States', 'Cross-browser'] },
];

const replicated = [
  'Overall layout and section structure',
  'Hero section with headline and CTA',
  'Features/benefits grid',
  'Pricing or testimonials section',
  'Footer with links',
  'Responsive mobile layout',
];

const improvements = [
  'Cleaner, semantic HTML structure',
  'Improved mobile responsiveness',
  'Smoother hover transitions',
  'Better color contrast ratios',
  'Replaced images with CSS shapes where possible',
  'Faster load time — no unnecessary assets',
];

const highlights = [
  { icon: '🎯', title: 'Pixel-Perfect Layout', desc: 'Carefully matched spacing, font sizes, and color values to replicate the original design as faithfully as possible.' },
  { icon: '📱', title: 'Mobile-First', desc: 'Built mobile-first with responsive breakpoints — layout adapts gracefully from 320px to 1440px wide.' },
  { icon: '🎨', title: 'CSS-Only Animations', desc: 'Smooth hover effects and transitions on buttons and cards — all done with pure CSS, no JavaScript.' },
  { icon: '🧩', title: 'Component Thinking', desc: 'Structured the HTML into reusable sections — nav, hero, features, pricing, footer — as if building real components.' },
  { icon: '🌐', title: 'Cross-Browser', desc: 'Tested and verified on Chrome, Firefox, and Safari. Handled vendor prefix differences where needed.' },
  { icon: '♿', title: 'Accessible Markup', desc: 'Used semantic HTML elements — nav, main, section, article — to improve accessibility and SEO structure.' },
];

export default function LandingClone() {
  useDocumentTitle('Landing Page Clone — Emmanuel Oyewole');

  return (
    <>
      <ProjectNav />
      <ProjectHero num="02" title={['Landing Page', 'Clone']} meta={meta} glow="tl" />

      <div className="project-body">
        <Reveal className="screenshots">
          <div className="screenshot-main">
            <img className="screenshot-media" src="/Images/Jumia-Clone-Homepage.JPG" alt="Landing page clone — homepage" />
          </div>
          <div className="screenshot-thumbs">
            <div className="screenshot-thumb"><img src="/Images/Jumia-Clone-registration.JPG" alt="Registration page" /></div>
            <div className="screenshot-thumb"><img src="/Images/vendorpage-login.JPG" alt="Vendor login page" /></div>
            <div className="screenshot-thumb"><img src="/Images/jumi-footer.JPG" alt="Footer section" /></div>
          </div>
        </Reveal>

        <Reveal className="comparison" delay={1}>
          <h2>Original vs. Clone</h2>
          <div className="compare-grid">
            <div className="compare-col">
              <div className="compare-col-label original">What I Replicated</div>
              <ul>{replicated.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="compare-col">
              <div className="compare-col-label clone">My Improvements</div>
              <ul>{improvements.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </div>
        </Reveal>

        <InfoGrid sections={sections} delay={2}>
          <h2>About This Project</h2>
          <p>
            This project was a deliberate exercise in <strong>pixel-perfect reproduction</strong>. I picked a real-world SaaS landing page and rebuilt it from scratch — no inspecting the source code, just visual matching from the browser.
          </p>
          <p>
            The challenge was translating a design I didn't build into clean, structured HTML and CSS. This forced me to think carefully about <strong>layout systems, spacing consistency, and component decomposition</strong> — skills that carry directly into any professional frontend role.
          </p>
          <p>
            I paid special attention to <strong>cross-browser compatibility</strong> and tested the finished result on Chrome, Firefox, and Safari, making adjustments wherever rendering differed.
          </p>
          <h2 className="spaced">What I Learned</h2>
          <p>
            Cloning a design sharpens your eye dramatically. I started noticing subtle things — <strong>shadow softness, button border-radius consistency, section padding rhythm</strong> — that I would have overlooked before. It's one of the best ways to level up CSS skills fast.
          </p>
        </InfoGrid>

        <Highlights items={highlights} />
        <ProjectCTA text="View the finished clone or browse the source code on GitHub." />
      </div>

      <SiteFooter project="02" />
    </>
  );
}
