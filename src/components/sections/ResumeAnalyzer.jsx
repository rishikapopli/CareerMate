import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle, Warning, MagnifyingGlass, XCircle } from '@phosphor-icons/react';
import './ResumeAnalyzer.css';

const resumeMetrics = [
  { label: 'ATS Score', value: 87, color: '#34d399', icon: CheckCircle },
  { label: 'Keyword Match', value: 78, color: '#6382ff', icon: MagnifyingGlass },
  { label: 'Formatting', value: 92, color: '#a78bfa', icon: CheckCircle },
];

const skills = ['React', 'Node.js', 'Python', 'SQL', 'Git', 'AWS'];
const missing = ['Docker', 'Kubernetes', 'CI/CD'];

export default function ResumeAnalyzer() {
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScanProgress((p) => (p >= 100 ? 0 : p + 2));
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="resume" className="resume">
      <div className="resume__inner">
        <motion.div
          className="resume__header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="resume__label">Resume Analyzer</span>
          <h2 className="resume__title">
            Optimize Your Resume
            <br />
            <span className="resume__title-gradient">With AI Intelligence</span>
          </h2>
        </motion.div>

        <div className="resume__layout">
          <motion.div
            className="resume__preview"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <div className="resume__doc">
              <div className="resume__scan-line" style={{ top: `${scanProgress}%` }} />
              <div className="resume__doc-header">
                <FileText size={20} weight="duotone" />
                <span>resume_2026.pdf</span>
              </div>
              <div className="resume__doc-lines">
                <div className="resume__doc-line resume__doc-line--name" />
                <div className="resume__doc-line resume__doc-line--title" />
                <div className="resume__doc-line resume__doc-line--short" />
                <div className="resume__doc-spacer" />
                <div className="resume__doc-line resume__doc-line--section" />
                <div className="resume__doc-line resume__doc-line--full" />
                <div className="resume__doc-line resume__doc-line--full" />
                <div className="resume__doc-line resume__doc-line--medium" />
                <div className="resume__doc-spacer" />
                <div className="resume__doc-line resume__doc-line--section" />
                <div className="resume__doc-line resume__doc-line--full" />
                <div className="resume__doc-line resume__doc-line--full" />
                <div className="resume__doc-line resume__doc-line--short" />
              </div>
            </div>
          </motion.div>

          <motion.div
            className="resume__analysis"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <div className="resume__metrics">
              {resumeMetrics.map((m, i) => (
                <div key={i} className="resume__metric">
                  <div className="resume__metric-header">
                    <m.icon size={16} weight="duotone" style={{ color: m.color }} />
                    <span>{m.label}</span>
                    <span className="resume__metric-value" style={{ color: m.color }}>{m.value}%</span>
                  </div>
                  <div className="resume__metric-bar">
                    <motion.div
                      className="resume__metric-fill"
                      style={{ background: m.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${m.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.15 }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="resume__section">
              <h4>Skills Detected</h4>
              <div className="resume__tags">
                {skills.map((s) => (
                  <span key={s} className="resume__tag resume__tag--found">{s}</span>
                ))}
              </div>
            </div>

            <div className="resume__section">
              <h4>Missing Keywords</h4>
              <div className="resume__tags">
                {missing.map((s) => (
                  <span key={s} className="resume__tag resume__tag--missing">
                    <Warning size={12} weight="fill" />
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="resume__section">
              <h4>AI Suggestions</h4>
              <ul className="resume__suggestions">
                <li>Add Docker & containerization experience</li>
                <li>Include quantifiable project metrics</li>
                <li>Add CI/CD pipeline familiarity</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
