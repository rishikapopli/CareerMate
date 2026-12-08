import { ArrowRight, CheckCircle, MagnifyingGlass, TextAlignLeft } from '@phosphor-icons/react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Head from './Head';
import Reveal from './Reveal';

const metrics = [[CheckCircle, 'ATS Score', 87], [MagnifyingGlass, 'Keyword Match', 78], [TextAlignLeft, 'Formatting', 92]];
const found = ['React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS'];
const missing = ['Docker', 'Kubernetes', 'CI/CD'];
const suggestions = ['Add Docker & containerization experience', 'Include quantifiable project metrics', 'Add CI/CD pipeline familiarity'];

// The number ties a spot on the resume to the note about it.
const Pin = ({ n }) => <b className="lp-pin" data-n={n}>{n}</b>;

export default function Resume() {
  return (
    <section id="resume" className="lp-section">
      <div className="lp-wrap">
        <Head center label="Resume Analyzer" title="Optimize your resume" highlight="with AI intelligence." />

        <div className="lp-desk">
          <ul className="lp-scores">
            {metrics.map(([Icon, label, value], i) => (
              <li key={label}>
                <Reveal delay={i * 0.15}>
                  <Icon size={24} weight="duotone" />
                  <b>{value}<small>%</small></b>
                  <span>{label}</span>
                  <i>
                    <motion.i initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.3 + i * 0.15 }} />
                  </i>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="lp-sheet">
            <span className="lp-sheet__scan" aria-hidden="true" />
            <header>
              <strong>Your Name</strong>
              <span>Software Developer · resume_2026.pdf</span>
            </header>

            <h3>Summary</h3>
            <p>Computer science student who enjoys building web applications and solving problems.</p>

            <h3>Skills Detected</h3>
            <ul className="lp-marks">{found.map((s) => <li key={s}><mark>{s}</mark></li>)}</ul>

            <h3>Missing Keywords <Pin n={1} /></h3>
            <ul className="lp-blanks">{missing.map((s) => <li key={s}>+ {s}</li>)}</ul>

            <h3>Projects <Pin n={2} /></h3>
            <h4>Campus Events App</h4>
            <p>Built a <mark>React</mark> front end and a <mark>Node.js</mark> API for listing and booking events.</p>
            <h4>Expense Tracker</h4>
            <p>Stored records in <mark>SQL</mark> and charted monthly spending with <mark>Python</mark>.</p>

            <h3>Tools & Workflow <Pin n={3} /></h3>
            <p><mark>Git</mark> branches and pull requests; deployed on <mark>AWS</mark>.</p>

            <h3>Education</h3>
            <p>B.Tech, Computer Science</p>
          </Reveal>

          <div className="lp-notes">
            <h3>AI Suggestions</h3>
            <ol>
              {suggestions.map((s, i) => (
                <li key={s}>
                  <Reveal delay={0.3 + i * 0.2}>
                    <Pin n={i + 1} />
                    {s}
                  </Reveal>
                </li>
              ))}
            </ol>
            <Link to="/dashboard/resume" className="lp-btn lp-btn--primary">
              Check your resume <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
        </div>
        <p className="lp-sample">Sample analysis of a made-up resume</p>
      </div>
    </section>
  );
}
