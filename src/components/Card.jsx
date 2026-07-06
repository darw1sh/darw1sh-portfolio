export default function Card({ children, className = '' }) {
  return (
    <div
      className={`rounded-3xl border border-white/10 bg-surface-light p-6 shadow-soft backdrop-blur-2xl transition-colors duration-300 dark:border-white/10 dark:bg-surface-dark ${className}`}
    >
      {children}
    </div>
  );
}