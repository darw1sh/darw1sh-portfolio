import SectionTitle from '@/components/SectionTitle';
import Timeline from '@/components/Timeline';
import Card from '@/components/Card';
import usePageMeta from '@/hooks/usePageMeta';
import { experienceItems } from '@/data/experience';

export default function Experience() {
  usePageMeta({
    title: 'Experience',
    description: 'Experience timeline with ITI MERN training, archive work, full-stack projects, and AI project experience.',
  });

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="Experience"
        title="Training, work, and project delivery"
        description="A timeline of the internships, work experience, and applied projects that shaped my full-stack path."
      />

      <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
        <Timeline items={experienceItems} />
        <Card className="h-fit">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">What I value</p>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-600 dark:text-slate-300">
            <li>Clear communication when turning requirements into working product features.</li>
            <li>Reusable, modular code across frontend components and backend services.</li>
            <li>Practical delivery with attention to data, APIs, authentication, and responsive UI.</li>
            <li>Feedback loops that improve both product quality and my own skills.</li>
          </ul>
        </Card>
      </div>
    </div>
  );
}
