import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Star, Ghost, Smile, Heart } from 'lucide-react';

const RetroBranding: React.FC = () => {
  return (
    <div className="branding-container" style={{ paddingTop: '20px' }}>
      {/* Abstract Animated Logo */}
      <motion.div
        initial={{ rotate: -5, scale: 0.9 }}
        animate={{ rotate: 5, scale: 1.1 }}
        transition={{ repeat: Infinity, duration: 1.2, repeatType: "reverse" }}
        style={{
          background: 'var(--neon-blue)',
          border: '6px solid var(--ink-black)',
          padding: '2.5rem',
          borderRadius: '50% 50% 30% 70% / 50% 30% 70% 50%',
          boxShadow: '10px 10px 0px var(--neon-pink)',
          position: 'relative'
        }}
      >
        <Zap size={90} color="white" />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ position: 'absolute', top: -10, right: -10, color: 'var(--neon-green)' }}
        >
          <Star size={40} fill="currentColor" />
        </motion.div>
      </motion.div>

      {/* Stickers Scattered Arround */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [12, -12, 12] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="sticker"
        style={{ background: 'var(--neon-pink)', top: '10px', right: '-120px', borderRadius: '15px', padding: '15px' }}
      >
        <Heart size={40} color="white" fill="white" />
      </motion.div>

      <motion.div
        animate={{ x: [0, 15, 0], rotate: [-20, 10, -20] }}
        transition={{ repeat: Infinity, duration: 5 }}
        className="sticker"
        style={{ background: 'var(--neon-yellow)', bottom: '0px', left: '-150px', borderRadius: '50%', padding: '15px' }}
      >
        <Ghost size={40} color="var(--ink-black)" />
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ repeat: Infinity, duration: 2.5 }}
        className="sticker"
        style={{ background: 'var(--neon-green)', top: '80px', left: '-100px', borderRadius: '12px', padding: '12px' }}
      >
        <Smile size={40} color="var(--ink-black)" />
      </motion.div>
    </div>
  );
};

export default RetroBranding;
