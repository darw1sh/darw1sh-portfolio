import { motion } from 'framer-motion';

const particles = [
  { left: '8%', top: '18%', size: 12, delay: 0 },
  { left: '16%', top: '72%', size: 16, delay: 0.8 },
  { left: '34%', top: '28%', size: 10, delay: 1.4 },
  { left: '54%', top: '78%', size: 14, delay: 0.4 },
  { left: '68%', top: '18%', size: 18, delay: 1.1 },
  { left: '82%', top: '64%', size: 12, delay: 0.2 },
  { left: '92%', top: '26%', size: 9, delay: 1.6 },
];

export default function FloatingParticles() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {particles.map((particle) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          className="absolute rounded-full bg-gradient-to-br from-accent/30 via-accent-purple/20 to-accent-cyan/20 blur-sm"
          style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }}
          animate={{ y: [0, -18, 0], x: [0, 10, 0], opacity: [0.35, 0.75, 0.35] }}
          transition={{ duration: 7 + particle.delay, repeat: Infinity, ease: 'easeInOut', delay: particle.delay }}
        />
      ))}
    </div>
  );
}