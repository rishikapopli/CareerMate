import { ArrowLeft, Lightning } from '@phosphor-icons/react';
import { useNavigate } from 'react-router-dom';
import './ComingSoon.css';

export default function ComingSoon({ title, description }) {
  const navigate = useNavigate();

  return (
    <div className="coming-soon">
      <div className="coming-soon__icon">
        <Lightning size={48} weight="duotone" />
      </div>
      <h1>{title || 'Coming Soon'}</h1>
      <p>{description || 'This feature is under development. Stay tuned!'}</p>
      <button className="coming-soon__btn" onClick={() => navigate('/dashboard')}>
        <ArrowLeft size={18} />
        Back to Dashboard
      </button>
    </div>
  );
}
