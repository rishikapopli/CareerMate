import { useState, useRef } from 'react';
import ResumeService from '../../services/resumeService';
import ScoreRing from '../../components/dashboard/ScoreRing';
import { Upload, FileText, CheckCircle, X, ArrowRight, WarningCircle, Sparkle } from '@phosphor-icons/react';
import './ResumePage.css';

export default function ResumePage() {
  const [file, setFile] = useState(null);
  const [resume, setResume] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzingStep, setAnalyzingStep] = useState(0);
  const fileRef = useRef(null);

  const analysisSteps = ['Checking structure', 'Analyzing keywords', 'Evaluating skills', 'ATS compatibility check'];

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f && (f.name.endsWith('.pdf') || f.name.endsWith('.docx'))) {
      setFile(f);
    }
  };

  const analyzeResume = () => {
    if (!file) return;
    setAnalyzing(true);
    setAnalyzingStep(0);
    const interval = setInterval(() => {
      setAnalyzingStep(prev => {
        if (prev >= analysisSteps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            setResume({
              atsScore: 82,
              skills: ['React', 'JavaScript', 'TypeScript', 'Node.js', 'CSS', 'Git'],
              missingKeywords: ['Docker', 'AWS', 'CI/CD', 'Testing'],
              strengths: ['Strong project descriptions', 'Clear skill listing', 'Good formatting'],
              improvements: ['Add quantified achievements', 'Include more keywords', 'Add certification section'],
            });
            setAnalyzing(false);
          }, 500);
          return prev;
        }
        return prev + 1;
      });
    }, 800);
  };

  const resetAnalysis = () => {
    setFile(null);
    setResume(null);
    setAnalyzing(false);
    setAnalyzingStep(0);
    if (fileRef.current) fileRef.current.value = '';
  };

  return (
    <div className="resume-page">
      <div className="resume-page__header">
        <div className="resume-page__header-left">
          <div className="resume-page__header-icon">
            <FileText size={24} weight="duotone" />
          </div>
          <div>
            <h1 className="resume-page__title">Resume Analyzer</h1>
            <p className="resume-page__subtitle">Upload your resume to get an AI-powered career analysis.</p>
          </div>
        </div>
      </div>

      {/* Analyzing State */}
      {analyzing && (
        <div className="resume-page__analyzing">
          <div className="resume-page__analyzing-spinner" />
          <h3>Analyzing Resume...</h3>
          <div className="resume-page__analyzing-steps">
            {analysisSteps.map((step, i) => (
              <div key={i} className={`resume-page__step ${i <= analyzingStep ? 'done' : ''}`}>
                {i <= analyzingStep ? <CheckCircle size={16} weight="fill" /> : <div className="resume-page__step-dot" />}
                <span>{step}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Zone */}
      {!analyzing && !resume && (
        <div
          className="resume-page__upload"
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
        >
          <div className="resume-page__upload-icon">
            <Upload size={40} weight="duotone" />
          </div>
          <h3>Upload your Resume</h3>
          <p>Drag and drop or click to select. Supported formats: PDF, DOCX</p>
          <input ref={fileRef} type="file" accept=".pdf,.docx" onChange={handleFileChange} style={{ display: 'none' }} />
          <div className="resume-page__upload-actions">
            <button className="btn btn--secondary" onClick={() => fileRef.current?.click()}>Choose File</button>
            <button className="btn btn--primary" onClick={analyzeResume} disabled={!file}>
              Analyze Resume <ArrowRight size={16} />
            </button>
          </div>
          {file && (
            <div className="resume-page__file-info">
              <FileText size={16} />
              <span>{file.name}</span>
              <span className="resume-page__file-size">{(file.size / 1024).toFixed(1)} KB</span>
              <button className="resume-page__file-remove" onClick={() => { setFile(null); fileRef.current.value = ''; }}>
                <X size={14} />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Results */}
      {!analyzing && resume && (
        <>
          <div className="resume-page__results-top">
            <div className="resume-page__score-section">
              <ScoreRing score={resume.atsScore} size={120} />
              <div className="resume-page__score-info">
                <h3>Resume Health</h3>
                <span className={`resume-page__score-label ${resume.atsScore >= 80 ? 'good' : resume.atsScore >= 60 ? 'ok' : 'bad'}`}>
                  {resume.atsScore >= 80 ? 'Excellent' : resume.atsScore >= 60 ? 'Good' : 'Needs Improvement'}
                </span>
              </div>
            </div>
          </div>

          <div className="resume-page__details-grid">
            <div className="resume-page__detail-card">
              <h4>Skills Detected</h4>
              <div className="resume-page__tag-list">
                {resume.skills.map((s, i) => <span key={i} className="resume-page__tag resume-page__tag--green">{s}</span>)}
              </div>
            </div>
            <div className="resume-page__detail-card">
              <h4>Missing Keywords</h4>
              <div className="resume-page__tag-list">
                {resume.missingKeywords.map((k, i) => <span key={i} className="resume-page__tag resume-page__tag--red">{k}</span>)}
              </div>
            </div>
            <div className="resume-page__detail-card">
              <h4>Strengths</h4>
              <ul className="resume-page__check-list">
                {resume.strengths.map((s, i) => (
                  <li key={i}><CheckCircle size={14} weight="fill" className="resume-page__check-icon" />{s}</li>
                ))}
              </ul>
            </div>
            <div className="resume-page__detail-card">
              <h4>Areas to Improve</h4>
              <ul className="resume-page__check-list">
                {resume.improvements.map((s, i) => (
                  <li key={i}><WarningCircle size={14} weight="duotone" className="resume-page__warn-icon" />{s}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="resume-page__ai-recs">
            <div className="resume-page__recs-header">
              <Sparkle size={18} weight="duotone" />
              <h3>AI Recommendations</h3>
            </div>
            <div className="resume-page__recs-list">
              {resume.improvements.map((rec, i) => (
                <div key={i} className="resume-page__rec-item">
                  <span className="resume-page__rec-num">{i + 1}</span>
                  <div>
                    <p className="resume-page__rec-text">{rec}</p>
                    <p className="resume-page__rec-why">This will improve your ATS score and recruiter visibility.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="resume-page__actions">
            <button className="btn btn--secondary" onClick={resetAnalysis}>Analyze Another</button>
          </div>
        </>
      )}
    </div>
  );
}
