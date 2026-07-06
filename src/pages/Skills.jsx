import Card from '@/components/Card';
import SectionTitle from '@/components/SectionTitle';
import SkillCard from '@/components/SkillCard';
import AnimatedCounter from '@/components/AnimatedCounter';
import usePageMeta from '@/hooks/usePageMeta';
import { skillGroups } from '@/data/skills';

export default function Skills() {
  usePageMeta({
    title: 'Skills',
    description: 'Frontend, backend, database, and tooling skills presented with animated visual indicators.',
  });

  const summaryStats = [
    { label: 'Frontend stack', value: 9, suffix: '+' },
    { label: 'Backend tools', value: 6, suffix: '+' },
    { label: 'Workflow tools', value: 10, suffix: '+' },
  ];

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="Skills"
        title="A practical stack for MERN development"
        description="Animated progress indicators show the technologies from my CV across frontend, backend, data, tools, and AI."
      />

      <section className="grid gap-4 sm:grid-cols-3">
        {summaryStats.map((item) => (
          <AnimatedCounter key={item.label} value={item.value} suffix={item.suffix} label={item.label} />
        ))}
      </section>

      <section className="grid gap-6">
        {skillGroups.map((group) => (
          <Card key={group.title}>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">{group.title}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">{group.description}</h3>
              </div>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {group.skills.map((skill, index) => (
                <SkillCard key={skill.name} skill={skill} delay={index * 0.06} />
              ))}
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
