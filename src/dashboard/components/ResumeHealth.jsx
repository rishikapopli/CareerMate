import { Link } from 'react-router-dom';
import { CheckCircle, Warning, Lightbulb, FileText } from '@phosphor-icons/react';
import './ResumeHealth.css';

const iconMap = {
  success: CheckCircle,
  warning: Warning,
  tip: Lightbulb,
};

export default function ResumeHealth({ data }) {
  if (!data.analyzed) {
    return (
      <section className="panel resume-health">
        <div className="panel__head"><h2>Resume Health</h2></div>
        <div className="resume-health__empty">
          <FileText size={36} />
          <p>No resume analyzed yet.</p>
          <span>Upload your resume to get started.</span>
        </div>
        <Link to="/dashboard/resume" className="dash-btn dash-btn--primary">Analyze Resume</Link>
      </section>
    );
  }

  return (
    <section className="panel resume-health">
      <div className="panel__head">
        <h2>Resume Health</h2>
        <span className="resume-health__ats">ATS: {data.atsScore}/100</span>
      </div>

      <ul>
        {data.items.map((item) => {
          const Icon = iconMap[item.type];
          return (
            <li key={item.text} className={`resume-health__item--${item.type}`}>
              <Icon size={18} />
              <span>{item.text}</span>
            </li>
          );
        })}
      </ul>

      <Link to="/dashboard/resume" className="dash-btn dash-btn--quiet">
        <FileText size={16} /> Analyze Resume
      </Link>
    </section>
  );
}
