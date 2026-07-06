import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '@/components/Button';

export default function ProjectCard({ project, delay = 0 }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ delay }}
      className="group overflow-hidden rounded-[2rem] border border-white/10 bg-white/70 shadow-soft backdrop-blur-2xl transition hover:-translate-y-1 dark:bg-slate-950/70"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {!loaded ? <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-slate-200 via-slate-100 to-slate-200 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800" /> : null}
        <img
          src={project.image}
          alt={project.title}
          onLoad={() => setLoaded(true)}
          className={`h-full w-full object-cover transition duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">{project.category}</p>
            <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
          </div>
        </div>

        <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-full border border-white/10 bg-slate-100/80 px-3 py-1 text-xs text-slate-600 dark:bg-white/5 dark:text-slate-200"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
          {project.features.map((feature) => (
            <div key={feature} className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>{feature}</span>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button href={project.liveUrl} variant="primary">
            Live Demo
          </Button>
          <Button href={project.githubUrl} variant="secondary">
            GitHub
          </Button>
        </div>
      </div>
    </motion.article>
  );
}