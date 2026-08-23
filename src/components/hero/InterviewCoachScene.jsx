import { useRef, useEffect, useCallback } from 'react';
import Character from './Character';
import AIPlatform from './AIPlatform';
import HUDPanel from './HUDPanel';
import ParticleField from './ParticleField';
import ConnectionLines from './ConnectionLines';
import './InterviewCoachScene.css';

const hudPanels = [
  {
    id: 'mock',
    title: 'AI MOCK INTERVIEW',
    position: 'top-left',
    delay: 0.8,
    children: (
      <>
        <div className="hud__circular-stat">
          <svg viewBox="0 0 36 36" className="hud__ring">
            <path className="hud__ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="hud__ring-fill" strokeDasharray="89, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <span className="hud__circular-value">89%</span>
        </div>
        <div className="hud__stats">
          <div className="hud__stat-row"><span>Overall Score</span><span className="hud__stat-val">89%</span></div>
          <div className="hud__stat-row hud__stat-row--sub"><span>Great Performance!</span></div>
        </div>
      </>
    ),
  },
  {
    id: 'resume',
    title: 'RESUME HEALTH',
    position: 'top-right',
    delay: 1.0,
    children: (
      <>
        <div className="hud__circular-stat">
          <svg viewBox="0 0 36 36" className="hud__ring">
            <path className="hud__ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="hud__ring-fill" strokeDasharray="91, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <span className="hud__circular-value">91%</span>
        </div>
        <div className="hud__stats">
          <div className="hud__stat-row"><span>ATS Score</span><span className="hud__stat-val">91%</span></div>
          <div className="hud__stat-row hud__stat-row--sub"><span>Great Match!</span></div>
          <div className="hud__stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
        </div>
      </>
    ),
  },
  {
    id: 'dsa',
    title: 'DSA PRACTICE',
    position: 'mid-left',
    delay: 1.2,
    children: (
      <>
        <div className="hud__circular-stat">
          <svg viewBox="0 0 36 36" className="hud__ring">
            <path className="hud__ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="hud__ring-fill" strokeDasharray="72, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <span className="hud__circular-value">72%</span>
        </div>
        <div className="hud__stats">
          <div className="hud__stat-row"><span>Accuracy</span><span className="hud__stat-val">72%</span></div>
          <div className="hud__stat-row hud__stat-row--sub"><span>Keep Practicing!</span></div>
        </div>
      </>
    ),
  },
  {
    id: 'quiz',
    title: 'QUIZ SCORE',
    position: 'bottom-left',
    delay: 1.4,
    children: (
      <>
        <div className="hud__circular-stat">
          <svg viewBox="0 0 36 36" className="hud__ring">
            <path className="hud__ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="hud__ring-fill" strokeDasharray="85, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <span className="hud__circular-value">85%</span>
        </div>
        <div className="hud__stats">
          <div className="hud__stat-row"><span>Top 15%</span><span className="hud__stat-val">85%</span></div>
          <div className="hud__stat-row hud__stat-row--sub"><span>Excellent!</span></div>
        </div>
      </>
    ),
  },
  {
    id: 'readiness',
    title: 'INTERVIEW READINESS',
    position: 'mid-right',
    delay: 1.1,
    children: (
      <>
        <div className="hud__circular-stat">
          <svg viewBox="0 0 36 36" className="hud__ring">
            <path className="hud__ring-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
            <path className="hud__ring-fill" strokeDasharray="87, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
          </svg>
          <span className="hud__circular-value">87%</span>
        </div>
        <div className="hud__stats">
          <div className="hud__stat-row"><span>You are Interview Ready!</span></div>
        </div>
      </>
    ),
  },
  {
    id: 'progress',
    title: 'WEEKLY PROGRESS',
    position: 'bottom-right',
    delay: 1.3,
    children: (
      <div className="hud__bar-chart">
        {['M','T','W','T','F','S','S'].map((day, i) => {
          const heights = [60, 75, 45, 85, 70, 90, 55];
          return (
            <div key={i} className="hud__bar-col">
              <div className="hud__bar" style={{ '--bar-h': `${heights[i]}%` }} />
              <span className="hud__bar-label">{day}</span>
            </div>
          );
        })}
      </div>
    ),
  },
];

const parallaxMap = {
  'top-left': { x: -12, y: -10 },
  'top-right': { x: 12, y: -10 },
  'mid-left': { x: -18, y: -4 },
  'mid-right': { x: 18, y: -4 },
  'bottom-left': { x: -10, y: 6 },
  'bottom-right': { x: 10, y: 6 },
};

export default function InterviewCoachScene() {
  const sceneRef = useRef(null);
  const stageRef = useRef(null);
  const characterRef = useRef(null);
  const panelRefs = useRef([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef(null);
  const isVisibleRef = useRef(true);
  const isScrollingRef = useRef(false);
  const scrollTimerRef = useRef(null);

  const setPanelRef = useCallback((el, i) => {
    panelRefs.current[i] = el;
  }, []);

  useEffect(() => {
    const scene = sceneRef.current;
    if (!scene) return;

    // IntersectionObserver — pause when offscreen
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(scene);

    // Scroll detection — reduce animations while scrolling
    let scrollTicking = false;
    const handleScroll = () => {
      if (!scrollTicking) {
        requestAnimationFrame(() => {
          isScrollingRef.current = true;
          clearTimeout(scrollTimerRef.current);
          scrollTimerRef.current = setTimeout(() => {
            isScrollingRef.current = false;
          }, 150);
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Mouse — ref-based, no React state, throttled via RAF
    let mouseTicking = false;
    const handleMove = (e) => {
      if (mouseTicking) return;
      mouseTicking = true;
      requestAnimationFrame(() => {
        const rect = scene.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        mouseRef.current = { x, y };
        mouseTicking = false;
      });
    };
    window.addEventListener('mousemove', handleMove, { passive: true });

    // Animation loop — updates DOM directly via refs, no React state
    const animate = () => {
      if (!isVisibleRef.current) {
        rafRef.current = requestAnimationFrame(animate);
        return;
      }

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const scrolling = isScrollingRef.current;
      const intensity = scrolling ? 0.3 : 1;

      // Update stage parallax via CSS custom properties (GPU-composited)
      if (stageRef.current) {
        stageRef.current.style.setProperty('--px', `${mx * -4 * intensity}px`);
        stageRef.current.style.setProperty('--py', `${my * -4 * intensity}px`);
      }

      // Update character parallax
      if (characterRef.current) {
        characterRef.current.style.setProperty('--cx', `${mx * 5 * intensity}px`);
        characterRef.current.style.setProperty('--cy', `${my * 5 * intensity}px`);
      }

      // Update HUD panel parallax via CSS custom properties
      const panels = panelRefs.current;
      for (let i = 0; i < panels.length; i++) {
        const panel = panels[i];
        if (!panel) continue;
        const pos = panel.dataset.position;
        const p = parallaxMap[pos];
        if (!p) continue;
        panel.style.setProperty('--hx', `${mx * p.x * intensity}px`);
        panel.style.setProperty('--hy', `${my * p.y * intensity}px`);
      }

      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMove);
      cancelAnimationFrame(rafRef.current);
      clearTimeout(scrollTimerRef.current);
    };
  }, []);

  return (
    <div className="coach-scene" ref={sceneRef}>
      <div className="coach-scene__bg">
        <div className="coach-scene__radial" />
        <div className="coach-scene__grid" />
      </div>

      <ParticleField sceneRef={sceneRef} />

      <div className="coach-scene__stage" ref={stageRef}>
        <div className="coach-scene__character-wrap" ref={characterRef}>
          <Character />
          <div className="coach-scene__rim-light" />
          <div className="coach-scene__shadow" />
        </div>

        <AIPlatform />
      </div>

      {hudPanels.map((panel, i) => (
        <HUDPanel
          key={panel.id}
          panel={panel}
          ref={(el) => setPanelRef(el, i)}
        />
      ))}

      <ConnectionLines />
    </div>
  );
}
