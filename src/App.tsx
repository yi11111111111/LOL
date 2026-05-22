import React from 'react'
import RetroBranding from './components/RetroBranding'
import ChatInterface from './components/ChatInterface'
import { motion } from 'framer-motion'

function App() {
  return (
    <>
      {/* Colorful Splat Decorations */}
      <motion.div
        animate={{ scale: [1, 1.3, 1], rotate: [0, 20, 0] }}
        transition={{ repeat: Infinity, duration: 12 }}
        style={{
          position: 'fixed', top: '-50px', left: '-50px', width: '350px', height: '350px',
          background: 'var(--neon-green)', borderRadius: '40% 60% 70% 30%', opacity: 0.2, filter: 'blur(35px)', zIndex: -1
        }}
      />
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, -15, 0] }}
        transition={{ repeat: Infinity, duration: 10 }}
        style={{
          position: 'fixed', bottom: '-80px', right: '-80px', width: '450px', height: '450px',
          background: 'var(--neon-pink)', borderRadius: '70% 30% 50% 50%', opacity: 0.2, filter: 'blur(40px)', zIndex: -1
        }}
      />
      <motion.div
        animate={{ x: [-20, 20, -20] }}
        transition={{ repeat: Infinity, duration: 15 }}
        style={{
          position: 'fixed', top: '40%', right: '5%', width: '200px', height: '200px',
          background: 'var(--neon-blue)', borderRadius: '50%', opacity: 0.1, filter: 'blur(25px)', zIndex: -1
        }}
      />

      <RetroBranding />
      <main style={{ width: '100%', paddingBottom: '60px' }}>
        <ChatInterface />
      </main>

      {/* Decorative Branding Ornaments */}
      <div style={{ position: 'fixed', bottom: '40px', right: '40px', opacity: 0.4, transform: 'rotate(-5deg)' }}>
        <h2 style={{ fontFamily: 'var(--font-ink)', fontSize: '4.5rem', color: 'var(--neon-orange)', WebkitTextStroke: '2px var(--ink-black)' }}>STAY</h2>
        <h2 style={{ fontFamily: 'var(--font-ink)', fontSize: '5.5rem', color: 'var(--neon-green)', marginTop: '-30px', WebkitTextStroke: '2px var(--ink-black)' }}>FRESH!</h2>
      </div>
    </>
  )
}

export default App
