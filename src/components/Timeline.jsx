import { motion } from 'framer-motion';

export default function Timeline({ items }) {
  return (
    <div className="relative space-y-6 before:absolute before:left-5 before:top-2 before:h-full before:w-px before:bg-gradient-to-b before:from-accent/40 before:via-accent-purple/30 before:to-transparent sm:before:left-6">
      {items.map((item, index) => (
        <motion.article
          key={`${item.title}-${item.period}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ delay: index * 0.08 }}
          className="relative pl-16 sm:pl-20"
        >
          <span className="absolute left-0 top-2 h-11 w-11 rounded-full border border-white/10 bg-gradient-to-br from-accent via-accent-purple to-accent-cyan shadow-glow sm:h-12 sm:w-12" />
          <div className="rounded-3xl border border-white/10 bg-white/70 p-6 shadow-soft backdrop-blur-2xl dark:bg-slate-950/70">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">{item.period}</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.company}</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{item.description}</p>
            {item.points ? (
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {item.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
            {item.details ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {item.details.map((detail) => (
                  <span key={detail} className="rounded-full border border-white/10 bg-slate-100/80 px-3 py-1 text-xs text-slate-600 dark:bg-white/5 dark:text-slate-200">
                    {detail}
                  </span>
                ))}
              </div>
            ) : null}
          </div>
        </motion.article>
      ))}
    </div>
  );
}