import { FiDownload, FiExternalLink, FiPrinter } from 'react-icons/fi';
import Button from '@/components/Button';
import Card from '@/components/Card';
import SectionTitle from '@/components/SectionTitle';
import usePageMeta from '@/hooks/usePageMeta';
import { profile } from '@/data/profile';
import { resumeHighlights, resumeSections } from '@/data/resume';

export default function Resume() {
  usePageMeta({
    title: 'Resume',
    description: 'Downloadable PDF resume, view-online preview, and printable resume layout.',
  });

  return (
    <div className="space-y-10">
      <SectionTitle
        eyebrow="Resume"
        title="Simple access to the CV"
        description="Download the PDF, view it online, or use the printable version below."
      />

      <div className="flex flex-wrap gap-3">
        <Button href={profile.resumePdf} download variant="primary">
          <FiDownload />
          Download Resume PDF
        </Button>
        <Button href={profile.resumeView} variant="secondary" target="_blank" rel="noreferrer">
          <FiExternalLink />
          View Online
        </Button>
        <Button type="button" variant="ghost" onClick={() => window.print()}>
          <FiPrinter />
          Printable Version
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] print:block">
        <Card className="print:shadow-none print:border-slate-300 print:bg-white">
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 dark:border-white/10 print:border-slate-300 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Curriculum Vitae</p>
              <h3 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white print:text-black">{profile.name}</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-300 print:text-slate-700">{profile.role}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/70 px-4 py-3 text-sm text-slate-600 shadow-soft dark:bg-slate-950/70 dark:text-slate-300 print:border-slate-300 print:bg-white print:text-slate-700">
              {profile.location}
            </div>
          </div>

          <div className="mt-6 grid gap-6">
            <section>
              <h4 className="font-display text-xl font-semibold text-slate-900 dark:text-white print:text-black">Highlights</h4>
              <ul className="mt-3 space-y-2 text-sm leading-7 text-slate-600 dark:text-slate-300 print:text-slate-700">
                {resumeHighlights.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {resumeSections.map((section) => (
              <section key={section.title}>
                <h4 className="font-display text-xl font-semibold text-slate-900 dark:text-white print:text-black">{section.title}</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {section.items.map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-slate-100/80 px-3 py-1 text-xs text-slate-600 dark:bg-white/5 dark:text-slate-200 print:border-slate-300 print:bg-white print:text-slate-700">
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </Card>

        <Card className="space-y-4 print:shadow-none print:border-slate-300 print:bg-white">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-accent">Online preview</p>
          <iframe
            title="Resume preview"
            src={profile.resumePdf}
            className="h-[680px] w-full rounded-[1.5rem] border border-white/10 bg-white dark:border-white/10"
          />
        </Card>
      </div>
    </div>
  );
}