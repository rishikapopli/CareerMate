import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const HUDPanel = forwardRef(function HUDPanel({ panel }, ref) {
  const { title, position, delay, children } = panel;

  return (
    <motion.div
      ref={ref}
      className={`hud-panel hud-panel--${position}`}
      data-position={position}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="hud-panel__inner">
        <div className="hud-panel__corner hud-panel__corner--tl" />
        <div className="hud-panel__corner hud-panel__corner--tr" />
        <div className="hud-panel__corner hud-panel__corner--bl" />
        <div className="hud-panel__corner hud-panel__corner--br" />
        <h4 className="hud-panel__title">{title}</h4>
        <div className="hud-panel__content">
          {children}
        </div>
      </div>
    </motion.div>
  );
});

export default HUDPanel;
