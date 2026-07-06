import { motion } from 'framer-motion';

export default function SkillCard({ skill, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay }}
      className="rounded-3xl border border-white/10 bg-white/70 p-5 shadow-soft backdrop-blur-2xl dark:bg-slate-950/70"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-medium text-slate-900 dark:text-white">{skill.name}</h3>
        <span className="text-sm font-semibold text-accent">{skill.level}%</span>
      </div>

      <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.1 + delay }}
          className="h-full rounded-full bg-gradient-to-r from-accent via-accent-purple to-accent-cyan"
        />
      </div>

      <div className="mt-4 flex items-center gap-4">
        <div
          className="relative h-16 w-16 rounded-full"
          style={{ background: `conic-gradient(#2563eb ${skill.level}%, rgba(148,163,184,0.16) 0)` }}
        >
          <div className="absolute inset-2 rounded-full bg-white/85 dark:bg-slate-950/90" />
          <div className="absolute inset-0 flex items-center justify-center text-sm font-semibold text-slate-700 dark:text-slate-200">
            {skill.level}%
          </div>
        </div>
        <p className="text-sm leading-6 text-slate-600 dark:text-slate-300">
          Comfort level shown as a visual guide for continuous practice and project work.
        </p>
      </div>
    </motion.div>
  );
}