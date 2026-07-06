import { useEffect, useRef, useState } from 'react';
import useInViewOnce from '@/hooks/useInViewOnce';

export default function AnimatedCounter({ value, suffix = '', duration = 1400, label }) {
  const ref = useRef(null);
  const isInView = useInViewOnce(ref, { threshold: 0.35 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return undefined;

    const steps = 60;
    let frame = 0;
    const start = window.performance.now();

    const tick = (time) => {
      frame += 1;
      const progress = Math.min((time - start) / duration, 1);
      setCount(Math.round(value * progress));
      if (frame < steps && progress < 1) {
        requestAnimationFrame(tick);
      }
    };

    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [duration, isInView, value]);

  return (
    <div ref={ref} className="rounded-3xl border border-white/10 bg-white/70 p-5 text-center shadow-soft backdrop-blur-2xl dark:bg-slate-950/70">
      <p className="font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
        {count}
        {suffix}
      </p>
      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{label}</p>
    </div>
  );
}