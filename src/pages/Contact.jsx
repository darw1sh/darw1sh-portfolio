import { FiGithub, FiLinkedin, FiMapPin, FiMail, FiPhone } from 'react-icons/fi';
import SectionTitle from '@/components/SectionTitle';
import Card from '@/components/Card';
import ContactForm from '@/components/ContactForm';
import usePageMeta from '@/hooks/usePageMeta';
import { profile } from '@/data/profile';

export default function Contact() {
  usePageMeta({
    title: 'Contact',
    description: 'Contact form and communication details for collaboration or hiring opportunities.',
  });

  const contactItems = [
    { icon: FiMail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { icon: FiPhone, label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/[^+\\d]/g, '')}` },
    { icon: FiMapPin, label: 'Location', value: profile.location },
    { icon: FiLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/darw1sh', href: profile.linkedIn },
    { icon: FiGithub, label: 'GitHub', value: 'github.com/darw1sh', href: profile.github },
  ];

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="Contact"
        title="Let us talk about the role or project"
        description="Use the form or the direct details below to reach out."
      />

      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <ContactForm />

        <Card className="space-y-5">
          <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">Direct details</h3>
          <div className="grid gap-4">
            {contactItems.map((item) => {
              const Icon = item.icon;
              const content = (
                <>
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-accent/15 to-accent-purple/15 text-accent">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500 dark:text-slate-400">{item.label}</p>
                    <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">{item.value}</p>
                  </div>
                </>
              );

              return item.href ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/70 p-4 transition hover:-translate-y-0.5 hover:border-accent/40 dark:bg-slate-950/70"
                >
                  {content}
                </a>
              ) : (
                <div key={item.label} className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/70 p-4 dark:bg-slate-950/70">
                  {content}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
