import SectionTitle from '@/components/SectionTitle';
import Timeline from '@/components/Timeline';
import Card from '@/components/Card';
import usePageMeta from '@/hooks/usePageMeta';
import { educationItems } from '@/data/education';

export default function Education() {
  usePageMeta({
    title: 'Education',
    description: 'Education timeline with AI degree, ITI MERN training, graduation project, and certifications.',
  });

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="Education"
        title="Learning milestones and credentials"
        description="A concise look at the university, training, projects, and certifications that support my full-stack work."
      />

      <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <Timeline items={educationItems} />
        <Card className="h-fit">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Focus areas</p>
          <div className="mt-4 grid gap-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <p>MERN stack application development and API integration.</p>
            <p>Artificial intelligence, machine learning, and computer vision fundamentals.</p>
            <p>Problem solving, database systems, and collaborative project delivery.</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
