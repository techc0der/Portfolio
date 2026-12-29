import { useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import Section from '../ui/Section';
import { person } from '../data';

const field = 'mt-2 block w-full rounded-xl border border-line bg-panel px-4 py-3 text-lg text-fg placeholder:text-soft/70 focus:border-accent focus:outline-none';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  // There is no server behind this site, so the form hands over to the visitor's email app.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio message from ${data.get('name')}`);
    const body = encodeURIComponent(String(data.get('message')));
    window.location.href = `mailto:${person.email}?subject=${subject}&body=${body}`;
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is on screen as a link.
    }
  };

  return (
    <Section id="contact" title="Contact" lead="Hiring, or want to build something together? Write to me.">
      <div className="grid gap-14 md:grid-cols-2">
        <form data-reveal onSubmit={onSubmit} className="space-y-5">
          <label className="block font-semibold">
            Your name
            <input name="name" required autoComplete="name" className={field} />
          </label>
          <label className="block font-semibold">
            Message
            <textarea name="message" required rows={5} className={field} />
          </label>
          <button type="submit" className="keep-color min-h-12 rounded-full bg-tape px-8 text-lg font-bold text-black transition-colors hover:bg-fg hover:text-page">
            Write email
          </button>
          <p className="text-soft">Opens your email app with the message filled in.</p>
        </form>

        <div data-reveal className="space-y-8 text-lg">
          <div>
            <a href={`mailto:${person.email}`} className="break-all text-xl font-bold hover:text-accent sm:text-2xl">{person.email}</a>
            <button type="button" onClick={copy} className="mt-3 flex min-h-11 items-center gap-2 text-soft hover:text-fg">
              {copied ? <Check size={18} aria-hidden /> : <Copy size={18} aria-hidden />}
              <span aria-live="polite">{copied ? 'Copied' : 'Copy address'}</span>
            </button>
          </div>
          <ul>
            {([['LinkedIn', person.linkedin], ['GitHub', person.github]] as const).map(([name, url]) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-between border-b border-line font-semibold hover:border-accent hover:text-accent">
                  {name} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
          <p className="text-soft">{person.city}</p>
        </div>
      </div>
    </Section>
  );
}
