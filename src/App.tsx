import { useCallback, useEffect, useState } from 'react';
import { content, Locale, ProjectId } from './data/portfolio';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ProjectDrawer } from './components/ProjectDrawer';

const SECTION_IDS = ['experience', 'projects', 'about', 'contact'] as const;

function getInitialTheme(): 'dark' | 'light' {
  if (typeof document !== 'undefined') {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  return 'light';
}

function getInitialLocale(): Locale {
  try {
    const saved = localStorage.getItem('iklim-locale');
    if (saved === 'en' || saved === 'tr') return saved;
  } catch {
    // ignore storage errors
  }
  return 'tr';
}

export function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [theme, setTheme] = useState<'dark' | 'light'>(getInitialTheme);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [openProjectId, setOpenProjectId] = useState<ProjectId | null>(null);

  const t = content[locale];
  const openProject = openProjectId
    ? t.projects.items.find((p) => p.id === openProjectId) ?? null
    : null;

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.metaTitle;
    try {
      localStorage.setItem('iklim-locale', locale);
    } catch {
      // ignore
    }
  }, [locale, t.metaTitle]);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('iklim-theme-v4', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);

      const probe = window.scrollY + window.innerHeight * 0.34;
      let current = '';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleOpenProject = useCallback(
    (id: ProjectId) => {
      const idx = t.projects.items.findIndex((p) => p.id === id);
      if (idx !== -1) setActiveProjectIndex(idx);
      setOpenProjectId(id);
    },
    [t.projects.items],
  );

  const stepDrawer = useCallback(
    (delta: number) => {
      if (!openProjectId) return;
      const items = t.projects.items;
      const idx = items.findIndex((p) => p.id === openProjectId);
      if (idx === -1) return;
      const nextIdx = (idx + delta + items.length) % items.length;
      setActiveProjectIndex(nextIdx);
      setOpenProjectId(items[nextIdx].id);
    },
    [openProjectId, t.projects.items],
  );

  return (
    <>
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>
      <div
        className="scroll-line"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <Header
        locale={locale}
        t={t.nav}
        theme={theme}
        activeSection={activeSection}
        onToggleLocale={() => setLocale((prev) => (prev === 'tr' ? 'en' : 'tr'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
      />

      <main id="main-content">
        <Hero t={t.hero} onOpenProject={handleOpenProject} />
        <Experience t={t.experience} />
        <Projects
          t={t.projects}
          activeIndex={activeProjectIndex}
          onChangeIndex={setActiveProjectIndex}
          onOpenProject={handleOpenProject}
        />
        <About t={t.about} projects={t.projects.items} onOpenProject={handleOpenProject} />
        <Contact t={t.contact} />
      </main>

      <Footer t={t.footer} />

      <ProjectDrawer
        project={openProject}
        total={t.projects.items.length}
        labels={t.projects.drawer}
        onClose={() => setOpenProjectId(null)}
        onPrev={() => stepDrawer(-1)}
        onNext={() => stepDrawer(1)}
      />
    </>
  );
}
