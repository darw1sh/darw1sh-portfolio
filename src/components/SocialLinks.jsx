import { FiMail } from 'react-icons/fi';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';

const icons = {
  github: FaGithub,
  linkedin: FaLinkedinIn,
  email: FiMail,
};

export default function SocialLinks({ links, className = '' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {links.map((link) => {
        const Icon = icons[link.icon];
        return (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('http') ? '_blank' : undefined}
            rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
            aria-label={link.label}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/70 text-slate-700 shadow-soft backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-accent/40 hover:text-accent dark:bg-slate-950/70 dark:text-slate-100"
          >
            <Icon size={18} />
          </a>
        );
      })}
    </div>
  );
}