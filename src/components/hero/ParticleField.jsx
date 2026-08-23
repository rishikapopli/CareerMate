import { useRef, useMemo, useEffect } from 'react';

export default function ParticleField({ sceneRef }) {
  const canvasRef = useRef(null);
  const animRef = useRef(null);
  const isVisibleRef = useRef(true);
  const isScrollingRef = useRef(false);
  const scrollTimerRef = useRef(null);

  const particles = useMemo(() => {
    const count = window.innerWidth < 600 ? 20 : window.innerWidth < 900 ? 35 : 50;
    return Array.from({ length: count }, () => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.1,
      speedY: (Math.random() - 0.5) * 0.1,
      opacity: Math.random() * 0.4 + 0.1,
      pulse: Math.random() * Math.PI * 2,
      pulseSpeed: Math.random() * 0.015 + 0.003,
    }));
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = sceneRef?.current || canvas?.parentElement;
    if (!canvas || !parent) return;
    const ctx = canvas.getContext('2d');
    let w, h;

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      w = canvas.width = rect.width;
      h = canvas.height = rect.height;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // IntersectionObserver
    const observer = new IntersectionObserver(
      ([entry]) => { isVisibleRef.current = entry.isIntersecting; },
      { threshold: 0 }
    );
    observer.observe(parent);

    // Scroll detection
    let scrollTicking = false;
    const handleScroll = () => {
      if (!scrollTicking) {
        requestAnimationFrame(() => {
          isScrollingRef.current = true;
          clearTimeout(scrollTimerRef.current);
          scrollTimerRef.current = setTimeout(() => { isScrollingRef.current = false; }, 200);
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Get theme color once, refresh on mutation
    let r = 212, g = 175, b = 55;
    const updateColor = () => {
      const isDark = document.documentElement.getAttribute('data-theme') !== 'light';
      r = isDark ? 212 : 79;
      g = isDark ? 175 : 106;
      b = isDark ? 55 : 230;
    };
    updateColor();
    const themeObserver = new MutationObserver(updateColor);
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      if (!isVisibleRef.current) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }

      const scrolling = isScrollingRef.current;
      const moveScale = scrolling ? 0.005 : 0.02;

      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;
        p.pulse += p.pulseSpeed;

        if (p.x < -5) p.x = 105;
        if (p.x > 105) p.x = -5;
        if (p.y < -5) p.y = 105;
        if (p.y > 105) p.y = -5;

        const px = (p.x / 100) * w;
        const py = (p.y / 100) * h;
        const alpha = p.opacity * (0.6 + Math.sin(p.pulse) * 0.4);

        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        ctx.fill();

        if (p.size > 1.2) {
          ctx.beginPath();
          ctx.arc(px, py, p.size * 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha * 0.12})`;
          ctx.fill();
        }
      }

      animRef.current = requestAnimationFrame(draw);
    };
    animRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      themeObserver.disconnect();
      cancelAnimationFrame(animRef.current);
      clearTimeout(scrollTimerRef.current);
    };
  }, [particles, sceneRef]);

  return <canvas ref={canvasRef} className="particle-field" />;
}
