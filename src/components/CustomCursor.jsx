import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(pointer: fine)');
    if (!mediaQuery.matches) return undefined;

    const update = (event) => {
      setPosition({ x: event.clientX, y: event.clientY });
      setVisible(true);
    };

    const hide = () => setVisible(false);

    window.addEventListener('mousemove', update);
    window.addEventListener('mouseleave', hide);
    return () => {
      window.removeEventListener('mousemove', update);
      window.removeEventListener('mouseleave', hide);
    };
  }, []);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[90] hidden h-10 w-10 rounded-full border border-accent/40 bg-accent/10 shadow-glow backdrop-blur-sm lg:block"
      animate={{ x: position.x - 20, y: position.y - 20, opacity: visible ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24, mass: 0.2 }}
    />
  );
}