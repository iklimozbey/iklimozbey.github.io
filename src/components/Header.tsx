import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Locale, LocaleContent, profile } from '../data/portfolio';

interface HeaderProps {
  locale: Locale;
  t: LocaleContent['nav'];
  theme: 'dark' | 'light';
  activeSection: string;
  onToggleLocale: () => void;
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { id: 'experience', num: '01', key: 'experience' },
  { id: 'projects', num: '02', key: 'projects' },
  { id: 'about', num: '03', key: 'about' },
  { id: 'contact', num: '04', key: 'contact' },
] as const;

function formatAnkaraTime() {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '';
  }
}

export function Header({
  locale,
  t,
  theme,
  activeSection,
  onToggleLocale,
  onToggleTheme,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [clock, setClock] = useState(formatAnkaraTime);

  useEffect(() => {
    const id = window.setInterval(() => setClock(formatAnkaraTime()), 30_000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="topbar">
        <div className="wrap topbar__inner">
          <div className="topbar__left">
            <a href="#top" className="brand" aria-label={profile.fullName}>
              {profile.shortName}
              <span className="brand__sq" aria-hidden="true" />
            </a>
            {clock && (
              <span className="topbar__clock" aria-hidden="true">
                {t.city} · {clock}
              </span>
            )}
          </div>

          <nav className="topbar__right" aria-label="Primary">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`nav-link${activeSection === item.id ? ' is-active' : ''}`}
                  >
                    <span className="nav-link__num">{item.num}</span>
                    {t[item.key]}
                  </a>
                </li>
              ))}
            </ul>

            <div className="topbar__controls">
              <button
                type="button"
                className="ctrl-btn"
                onClick={onToggleLocale}
                aria-label={t.switchLangLabel}
              >
                <span className={locale === 'tr' ? 'is-on' : undefined}>TR</span>
                <span aria-hidden="true">/</span>
                <span className={locale === 'en' ? 'is-on' : undefined}>EN</span>
              </button>

              <button
                type="button"
                className="ctrl-btn"
                onClick={onToggleTheme}
                aria-label={theme === 'dark' ? t.toggleThemeLight : t.toggleThemeDark}
                title={theme === 'dark' ? t.toggleThemeLight : t.toggleThemeDark}
              >
                {theme === 'dark' ? <Sun size={15} strokeWidth={1.75} /> : <Moon size={15} strokeWidth={1.75} />}
              </button>

              <button
                type="button"
                className="ctrl-btn menu-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? t.closeMenu : t.openMenu}
              >
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu" role="dialog" aria-modal="true" aria-label="Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-menu__link"
              onClick={() => setMenuOpen(false)}
            >
              {t[item.key]}
              <span>{item.num}</span>
            </a>
          ))}
        </div>
      )}
    </>
  );
}
