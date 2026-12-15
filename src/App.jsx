import { useCallback, useEffect, useState } from 'react';
import About from './components/About';
import CommandPalette from './components/CommandPalette';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import MagicCursor from './components/MagicCursor';
import Navbar from './components/Navbar';
import News from './components/News';
import Portfolio from './components/Portfolio';
import Resume from './components/Resume';
import ScrollTopButton from './components/ScrollTopButton';
import Skills from './components/Skills';
import TalkBanner from './components/TalkBanner';
import ThemeSettings from './components/ThemeSettings';
import { useTheme } from './hooks/useTheme';

const SECTION_IDS = [
  'home',
  'about',
  'portfolio',
  'skills',
  'resume',
  'news',
  'contact',
];

export default function App() {
  const {
    scheme,
    effectiveScheme,
    systemPrefersDark,
    setScheme,
    accent,
    setAccent,
    magicCursor,
    setMagicCursor,
  } = useTheme();

  const [activeSection, setActiveSection] = useState('home');
  const [commandOpen, setCommandOpen] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState(null);

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    );
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0, 0.2, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleToggleScheme = useCallback(() => {
    const target = effectiveScheme === 'dark' ? 'light' : 'dark';
    const systemScheme = systemPrefersDark ? 'dark' : 'light';
    setScheme(target === systemScheme ? 'system' : target);
  }, [effectiveScheme, systemPrefersDark, setScheme]);

  return (
    <div className="app-shell" data-color={accent}>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onOpenCommand={() => setCommandOpen(true)}
      />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Portfolio
          selectedItem={selectedCert}
          onSelectItem={setSelectedCert}
        />
        <Skills />
        <Resume />
        <TalkBanner />
        <News
          selectedArticle={selectedArticle}
          onSelectArticle={setSelectedArticle}
        />
        <Contact />
      </main>

      <Footer />

      <ThemeSettings
        scheme={scheme}
        systemPrefersDark={systemPrefersDark}
        setScheme={setScheme}
        accent={accent}
        setAccent={setAccent}
        magicCursor={magicCursor}
        setMagicCursor={setMagicCursor}
      />

      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectCertificate={(cert) => setSelectedCert(cert)}
        onSelectNews={(article) => setSelectedArticle(article)}
        onToggleScheme={handleToggleScheme}
        effectiveScheme={effectiveScheme}
      />

      <ScrollTopButton />
      <MagicCursor enabled={magicCursor} />
    </div>
  );
}
