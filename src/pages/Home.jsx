import { motion } from 'framer-motion';
import { FiArrowRight, FiDownload } from 'react-icons/fi';
import Button from '@/components/Button';
import Card from '@/components/Card';
import SectionTitle from '@/components/SectionTitle';
import SocialLinks from '@/components/SocialLinks';
import AnimatedCounter from '@/components/AnimatedCounter';
import TypingText from '@/components/TypingText';
import usePageMeta from '@/hooks/usePageMeta';
import { profile, socialLinks } from '@/data/profile';

export default function Home() {
  usePageMeta({
    title: 'Home',
    description: 'Full-stack MERN portfolio for Mahmoud Darwish with React, Node.js, TypeScript, and AI project experience.',
  });

  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-white/60 p-8 shadow-soft backdrop-blur-2xl dark:bg-slate-950/60 sm:p-10 lg:p-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(124,58,237,0.18),transparent_30%)]" />
        <div className="relative grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.34em] text-accent">Available for opportunities</p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-300 sm:text-xl">
              <span className="font-semibold text-slate-900 dark:text-white">{profile.role}</span> building MERN applications, responsive interfaces, REST APIs, and AI-assisted web experiences.
            </p>

            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-600 dark:text-slate-300 sm:text-lg">
              {profile.intro}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={profile.resumePdf} variant="primary" download>
                <FiDownload />
                View Resume
              </Button>
              <Button to="/contact" variant="secondary">
                Contact Me
                <FiArrowRight />
              </Button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <SocialLinks links={socialLinks} />
              <div>
                <TypingText words={['MERN apps with clean APIs.', 'Responsive React interfaces for real users.', 'AI-aware web projects with practical delivery.']} className="text-sm font-medium text-slate-700 dark:text-slate-200" />
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-accent/20 via-accent-purple/20 to-accent-cyan/20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/85 p-6 text-white shadow-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.32em] text-slate-400">Portfolio Snapshot</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold">MERN stack and AI-aware web work</h2>
                </div>
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-accent via-accent-purple to-accent-cyan" />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Card className="bg-white/10 text-white dark:bg-white/10">
                  <p className="text-sm text-slate-300">Focus</p>
                  <p className="mt-2 font-display text-xl">Full-stack React applications</p>
                </Card>
                <Card className="bg-white/10 text-white dark:bg-white/10">
                  <p className="text-sm text-slate-300">Stack</p>
                  <p className="mt-2 font-display text-xl">React, Node.js, TypeScript</p>
                </Card>
              </div>

              <div className="mt-6 rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Working style</p>
                <p className="mt-3 text-sm leading-7 text-slate-300">
                  Practical project delivery, reusable components, structured APIs, authentication flows, and a steady focus on clean communication.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {profile.stats.map((stat) => (
          <AnimatedCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card>
          <SectionTitle
            eyebrow="About"
            title="Professional summary"
            description="A concise snapshot of what I build, how I think, and the type of team I want to join."
          />
          <p className="mt-6 text-sm leading-7 text-slate-600 dark:text-slate-300">{profile.summary}</p>
        </Card>
        <Card>
          <SectionTitle
            eyebrow="Career goals"
            title="What I am looking for"
            description="An entry point into a product team where useful features and engineering discipline matter."
          />
          <p className="mt-6 text-sm leading-7 text-slate-600 dark:text-slate-300">{profile.careerGoals}</p>
        </Card>
      </section>
    </div>
  );
}
