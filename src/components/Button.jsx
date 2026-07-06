import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Button({
  children,
  className = '',
  href,
  to,
  variant = 'primary',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-transparent';

  const variants = {
    primary:
      'bg-gradient-to-r from-accent via-accent-purple to-accent-cyan text-white shadow-glow hover:shadow-[0_20px_60px_rgba(37,99,235,0.35)]',
    secondary:
      'border border-slate-200/70 bg-white/70 text-slate-900 shadow-soft backdrop-blur-xl hover:border-accent/40 hover:text-accent dark:border-white/10 dark:bg-slate-950/60 dark:text-white',
    ghost:
      'bg-transparent text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-white/5',
  };

  const classNames = `${baseClasses} ${variants[variant] || variants.primary} ${className}`;

  if (to) {
    const MotionLink = motion(Link);
    return (
      <MotionLink whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} to={to} className={classNames} {...props}>
        {children}
      </MotionLink>
    );
  }

  if (href) {
    return (
      <motion.a whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} href={href} className={classNames} {...props}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} type={type} className={classNames} {...props}>
      {children}
    </motion.button>
  );
}