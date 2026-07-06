import { FiArrowRight } from 'react-icons/fi';
import Button from '@/components/Button';
import Card from '@/components/Card';
import SectionTitle from '@/components/SectionTitle';
import usePageMeta from '@/hooks/usePageMeta';
import { profile } from '@/data/profile';

export default function About() {
  usePageMeta({
    title: 'About Me',
    description: 'Professional summary, journey, technologies, and career goals for a full-stack MERN web developer.',
  });

  const highlights = ['MERN stack', 'REST APIs', 'TypeScript', 'Computer vision'];

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="About Me"
        title="A full-stack MERN developer with an AI background"
        description="I build web applications across the frontend and backend, with a practical eye for clean structure and useful product behavior."
      />

      <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
        <Card className="flex min-h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 text-white">
          <div className="relative flex h-full w-full items-center justify-center rounded-[2rem] border border-white/10 bg-white/5 p-8">
            <div className="absolute -left-8 top-6 h-40 w-40 rounded-full bg-accent/25 blur-3xl" />
            <div className="absolute -bottom-10 right-0 h-52 w-52 rounded-full bg-accent-purple/25 blur-3xl" />
            <div className="relative flex h-72 w-72 items-center justify-center rounded-[2rem] border border-white/15 bg-white/10 p-5">
              <div className="flex h-full w-full items-center justify-center rounded-[1.5rem] border border-dashed border-white/20 text-center">
                <div>
                  <p className="font-display text-3xl font-bold">Mahmoud Darwish</p>
                  <p className="mt-3 text-sm text-slate-300">Full-Stack MERN Web Developer based in Alexandria, Egypt.</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid gap-6">
          <Card>
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">Professional summary</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{profile.summary}</p>
          </Card>
          <Card>
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">My journey</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{profile.journey}</p>
          </Card>
          <Card>
            <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">Technologies I enjoy</h3>
            <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{profile.technologies}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {highlights.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-slate-100/80 px-3 py-1 text-xs text-slate-600 dark:bg-white/5 dark:text-slate-200">
                  {item}
                </span>
              ))}
            </div>
            <Button to="/skills" variant="secondary" className="mt-6">
              Explore Skills
              <FiArrowRight />
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}
