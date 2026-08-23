import { motion } from 'framer-motion';
import characterImg from '../../assets/hero.png';

export default function Character() {
  return (
    <motion.div
      className="character"
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="character__image-wrap">
        <img
          src={characterImg}
          alt="AI Interview Coach"
          className="character__image"
          draggable={false}
        />
      </div>
    </motion.div>
  );
}
