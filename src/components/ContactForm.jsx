import { useState } from 'react';
import Button from '@/components/Button';

const initialState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setStatus('success');
    setForm(initialState);
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/70 p-6 shadow-soft backdrop-blur-2xl dark:bg-slate-950/70">
      <form onSubmit={handleSubmit} className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            Name
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none ring-0 transition placeholder:text-slate-400 focus:border-accent dark:bg-slate-950/70 dark:text-white"
              placeholder="Your full name"
            />
          </label>
          <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
            Email
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              required
              className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-accent dark:bg-slate-950/70 dark:text-white"
              placeholder="you@example.com"
            />
          </label>
        </div>

        <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          Subject
          <input
            name="subject"
            value={form.subject}
            onChange={handleChange}
            required
            className="rounded-2xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-accent dark:bg-slate-950/70 dark:text-white"
            placeholder="Project enquiry or collaboration"
          />
        </label>

        <label className="grid gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
          Message
          <textarea
            name="message"
            value={form.message}
            onChange={handleChange}
            rows="6"
            required
            className="rounded-3xl border border-white/10 bg-white/90 px-4 py-3 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-accent dark:bg-slate-950/70 dark:text-white"
            placeholder="Tell me about the role, project, or collaboration you have in mind."
          />
        </label>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <Button type="submit" variant="primary">
            Send Message
          </Button>
          {status === 'success' ? (
            <p className="text-sm text-emerald-600 dark:text-emerald-400">Thanks. This form is ready to connect to your preferred backend or email service.</p>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400">Built for accessibility and easy integration with a form backend.</p>
          )}
        </div>
      </form>
    </div>
  );
}