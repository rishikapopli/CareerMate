import { motion } from 'framer-motion';

export default function AIPlatform() {
  return (
    <div className="ai-platform">
      <svg viewBox="0 0 400 120" className="ai-platform__svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="platformGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#D4AF37" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="ringGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D4AF37" stopOpacity="0" />
            <stop offset="30%" stopColor="#D4AF37" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#D4AF37" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ringGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F4D06F" stopOpacity="0" />
            <stop offset="40%" stopColor="#F4D06F" stopOpacity="0.4" />
            <stop offset="60%" stopColor="#F4D06F" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#F4D06F" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Background glow */}
        <ellipse cx="200" cy="60" rx="190" ry="55" fill="url(#platformGlow)" />

        {/* Outer ring - slow rotation */}
        <ellipse cx="200" cy="60" rx="180" ry="50" fill="none" stroke="url(#ringGrad1)" strokeWidth="1" opacity="0.5">
          <animateTransform attributeName="transform" type="rotate" from="0 200 60" to="360 200 60" dur="30s" repeatCount="indefinite" />
        </ellipse>

        {/* Tick marks on outer ring */}
        <g opacity="0.3">
          {Array.from({ length: 36 }).map((_, i) => {
            const angle = (i * 10) * Math.PI / 180;
            const x1 = 200 + Math.cos(angle) * 178;
            const y1 = 60 + Math.sin(angle) * 49;
            const x2 = 200 + Math.cos(angle) * 183;
            const y2 = 60 + Math.sin(angle) * 50.5;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#D4AF37" strokeWidth="0.5" />;
          })}
        </g>

        {/* Middle ring - opposite rotation */}
        <ellipse cx="200" cy="60" rx="145" ry="40" fill="none" stroke="url(#ringGrad2)" strokeWidth="1" opacity="0.5">
          <animateTransform attributeName="transform" type="rotate" from="360 200 60" to="0 200 60" dur="20s" repeatCount="indefinite" />
        </ellipse>

        {/* Inner ring - pulse */}
        <ellipse cx="200" cy="60" rx="110" ry="30" fill="none" stroke="#D4AF37" strokeWidth="0.8" opacity="0.4">
          <animate attributeName="opacity" values="0.2;0.6;0.2" dur="3s" repeatCount="indefinite" />
        </ellipse>

        {/* Innermost ring */}
        <ellipse cx="200" cy="60" rx="75" ry="20" fill="none" stroke="#E6C35C" strokeWidth="0.6" opacity="0.3">
          <animate attributeName="opacity" values="0.15;0.45;0.15" dur="4s" repeatCount="indefinite" />
        </ellipse>

        {/* Center glow pulse */}
        <ellipse cx="200" cy="60" rx="40" ry="11" fill="#D4AF37" opacity="0.08">
          <animate attributeName="opacity" values="0.05;0.15;0.05" dur="2.5s" repeatCount="indefinite" />
        </ellipse>

        {/* HUD markings */}
        <g opacity="0.25" className="ai-platform__markings">
          <rect x="155" y="42" width="20" height="1" fill="#D4AF37" rx="0.5" />
          <rect x="225" y="42" width="20" height="1" fill="#D4AF37" rx="0.5" />
          <rect x="155" y="77" width="20" height="1" fill="#D4AF37" rx="0.5" />
          <rect x="225" y="77" width="20" height="1" fill="#D4AF37" rx="0.5" />
          <circle cx="155" cy="42" r="2" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
          <circle cx="245" cy="42" r="2" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
          <circle cx="155" cy="78" r="2" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
          <circle cx="245" cy="78" r="2" fill="none" stroke="#D4AF37" strokeWidth="0.5" />
        </g>

        {/* Small rotating element */}
        <g opacity="0.3">
          <circle cx="200" cy="60" r="3" fill="#D4AF37">
            <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      </svg>

      {/* Vertical projection beams */}
      <div className="ai-platform__beams">
        <div className="ai-platform__beam" />
        <div className="ai-platform__beam ai-platform__beam--2" />
        <div className="ai-platform__beam ai-platform__beam--3" />
      </div>
    </div>
  );
}
