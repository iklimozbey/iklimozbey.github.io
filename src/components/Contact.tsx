import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { LocaleContent, profile } from '../data/portfolio';
import { useReveal } from '../hooks/useReveal';

interface ContactProps {
  t: LocaleContent['contact'];
}

export function Contact({ t }: ContactProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);
  const reveal = useReveal<HTMLDivElement>();

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      setCopiedKey(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Merhaba İklim — ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name}${senderEmail ? ` (${senderEmail})` : ''}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const CopyBtn = ({ id, value }: { id: string; value: string }) => (
    <button type="button" className="btn btn--line btn--sm" onClick={() => handleCopy(id, value)}>
      {copiedKey === id ? <Check size={13} /> : <Copy size={13} />}
      {copiedKey === id ? t.copied : t.copy}
    </button>
  );

  return (
    <section id="contact" className="band" aria-labelledby="contact-heading">
      <div className="wrap">
        <div className="section-bar">
          <div className="section-title-group">
            <span className="section-idx">04</span>
            <h2 id="contact-heading" className="section-title">
              {t.title}
            </h2>
          </div>
        </div>

        <div ref={reveal.ref} className={`contact-grid reveal${reveal.visible ? ' is-visible' : ''}`}>
          <div>
            <p className="contact-headline">{t.headline}</p>
            {profile.email && (
              <div className="contact-form-wrap">
                <button
                  type="button"
                  className="btn btn--accent"
                  aria-expanded={formOpen}
                  onClick={() => {
                    setFormOpen((prev) => !prev);
                    setSent(false);
                  }}
                >
                  <Mail size={14} aria-hidden="true" />
                  {formOpen ? t.cancelBtn : t.writeBtn}
                </button>

                {formOpen && (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="contact-form__pair">
                      <label className="field">
                        <span className="mono-label">{t.form.name}</span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={t.form.name}
                        />
                      </label>
                      <label className="field">
                        <span className="mono-label">{t.form.email}</span>
                        <input
                          type="email"
                          required
                          value={senderEmail}
                          onChange={(e) => setSenderEmail(e.target.value)}
                          placeholder="you@domain.com"
                        />
                      </label>
                    </div>
                    <label className="field">
                      <span className="mono-label">{t.form.message}</span>
                      <textarea
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={t.form.messagePlaceholder}
                      />
                    </label>
                    <div className="contact-form__actions">
                      <button type="submit" className="btn btn--accent btn--sm">
                        <Send size={13} aria-hidden="true" />
                        {t.form.submit}
                      </button>
                      <button
                        type="button"
                        className="btn btn--line btn--sm"
                        onClick={() => setFormOpen(false)}
                      >
                        {t.cancelBtn}
                      </button>
                    </div>
                    <p className="contact-form__note" role={sent ? 'status' : undefined}>
                      {sent ? t.form.sent : t.form.note}
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>

          <ul className="contact-rows">
            {profile.email && (
              <li className="contact-row">
                <span className="contact-row__key">{t.email}</span>
                <span className="contact-row__val">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </span>
                <CopyBtn id="email" value={profile.email} />
              </li>
            )}

            {profile.schoolEmail && (
              <li className="contact-row">
                <span className="contact-row__key">{t.schoolEmail}</span>
                <span className="contact-row__val">
                  <a href={`mailto:${profile.schoolEmail}`}>{profile.schoolEmail}</a>
                </span>
                <CopyBtn id="schoolEmail" value={profile.schoolEmail} />
              </li>
            )}

            <li className="contact-row">
              <span className="contact-row__key" lang="en">
                {t.github}
              </span>
              <span className="contact-row__val">
                <a href={profile.githubUrl} target="_blank" rel="noreferrer">
                  {profile.githubLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </span>
              <CopyBtn id="github" value={profile.githubUrl} />
            </li>

            {profile.linkedinUrl && (
              <li className="contact-row">
                <span className="contact-row__key" lang="en">
                  {t.linkedin}
                </span>
                <span className="contact-row__val">
                  <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
                    {profile.linkedinLabel || profile.linkedinUrl}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                </span>
              </li>
            )}

            <li className="contact-row">
              <span className="contact-row__key">{t.location}</span>
              <span className="contact-row__val">{t.locationValue}</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
