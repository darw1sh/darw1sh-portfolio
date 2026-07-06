import { useState } from 'react';
import SectionTitle from '@/components/SectionTitle';
import ProjectCard from '@/components/ProjectCard';
import usePageMeta from '@/hooks/usePageMeta';
import { projectFilters, projects } from '@/data/projects';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');

  usePageMeta({
    title: 'Projects',
    description: 'Project gallery with MERN, Node.js, JavaScript, and AI projects from Mahmoud Darwish.',
  });

  const filteredProjects = activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter || project.technologies.includes(activeFilter));

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="Projects"
        title="Selected full-stack, JavaScript, and AI work"
        description="A project showcase based on ITI training work, university AI work, and portfolio delivery."
      />

      <div className="flex flex-wrap gap-3">
        {projectFilters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              activeFilter === filter
                ? 'border-transparent bg-accent text-white shadow-glow'
                : 'border-white/10 bg-white/70 text-slate-600 hover:border-accent/40 hover:text-accent dark:bg-slate-950/60 dark:text-slate-300'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {filteredProjects.map((project, index) => (
          <ProjectCard key={project.title} project={project} delay={index * 0.06} />
        ))}
      </div>
    </div>
  );
}
