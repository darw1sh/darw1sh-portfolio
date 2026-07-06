import { Link } from 'react-router-dom';
import { navigation } from '@/data/navigation';
import { profile, socialLinks } from '@/data/profile';
import SocialLinks from '@/components/SocialLinks';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-white/70 px-4 py-10 backdrop-blur-2xl dark:bg-slate-950/70 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl font-bold text-slate-900 dark:text-white">{profile.name}</p>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-600 dark:text-slate-300">
            Full-Stack MERN Web Developer portfolio focused on React, Node.js, TypeScript, AI-aware projects, and practical product delivery.
          </p>
          <SocialLinks links={socialLinks} className="mt-5" />
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
            Pages
          </p>
          <div className="mt-4 grid gap-2">
            {navigation.map((item) => (
              <Link key={item.label} to={item.path} className="text-sm text-slate-600 transition hover:text-accent dark:text-slate-300">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">
            Contact
          </p>
          <div className="mt-4 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
            <a href={`mailto:${profile.email}`} className="transition hover:text-accent">
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/[^+\\d]/g, '')}`} className="transition hover:text-accent">
              {profile.phone}
            </a>
            <span>{profile.location}</span>
          </div>
        </div>
      </div>

      <p className="mx-auto mt-8 max-w-7xl text-xs text-slate-500 dark:text-slate-400">
        Copyright {new Date().getFullYear()} {profile.name}. Built with React, Vite, and motion-first UI patterns.
      </p>
    </footer>
  );
}
