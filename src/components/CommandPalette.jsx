import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { CERTIFICATES, NEWS_ITEMS } from '../data/portfolioData';
import { useDialogModal } from '../hooks/useDialogModal';

export default function CommandPalette({
  isOpen,
  onClose,
  onSelectCertificate,
  onSelectNews,
  onToggleScheme,
  effectiveScheme,
}) {
  const [query, setQuery] = useState('');
  const dialogRef = useDialogModal(isOpen, onClose);

  const actions = useMemo(() => {
    const navActions = [
      { id: 'nav-home', label: 'Go to Home', tag: 'Section', run: () => { window.location.hash = '#home'; } },
      { id: 'nav-about', label: 'Go to About Me', tag: 'Section', run: () => { window.location.hash = '#about'; } },
      { id: 'nav-cert', label: 'Go to Collected Certificates', tag: 'Section', run: () => { window.location.hash = '#portfolio'; } },
      { id: 'nav-skills', label: 'Go to Skills & Expertise', tag: 'Section', run: () => { window.location.hash = '#skills'; } },
      { id: 'nav-resume', label: 'Go to Academic & Resume', tag: 'Section', run: () => { window.location.hash = '#resume'; } },
      { id: 'nav-news', label: 'Go to Latest News', tag: 'Section', run: () => { window.location.hash = '#news'; } },
      { id: 'nav-contact', label: 'Go to Contact', tag: 'Section', run: () => { window.location.hash = '#contact'; } },
      {
        id: 'toggle-theme',
        label: `Switch to ${effectiveScheme === 'dark' ? 'Light' : 'Dark'} Mode`,
        tag: 'Theme',
        run: onToggleScheme,
      },
    ];

    const certActions = CERTIFICATES.map((cert) => ({
      id: `cert-${cert.id}`,
      label: `${cert.title} — ${cert.issuer}`,
      tag: 'Certificate',
      run: () => onSelectCertificate(cert),
    }));

    const newsActions = NEWS_ITEMS.map((item) => ({
      id: `news-${item.id}`,
      label: item.title,
      tag: 'News',
      run: () => onSelectNews(item),
    }));

    return [...navActions, ...certActions, ...newsActions];
  }, [effectiveScheme, onSelectCertificate, onSelectNews, onToggleScheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const execute = (action) => {
    onClose();
    setQuery('');
    action.run();
  };

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog command-dialog"
      aria-labelledby="cmd-palette-title"
      closedby="any"
    >
      <h1 id="cmd-palette-title" className="visually-hidden">
        Quick Navigation and Search
      </h1>

      <div className="cmd-search-row">
        <Search size={18} aria-hidden="true" style={{ color: 'var(--text-muted)' }} />
        <label htmlFor="cmd-search-input" className="visually-hidden">
          Search sections, certificates, or news
        </label>
        <input
          id="cmd-search-input"
          type="search"
          placeholder="Type a section, certificate, milestone, or command..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
        />
        <button
          type="button"
          className="dialog-close-btn"
          style={{ width: '34px', height: '34px' }}
          onClick={onClose}
          aria-label="Close quick jump"
        >
          <X size={16} aria-hidden="true" />
        </button>
      </div>

      <div className="cmd-results">
        {filtered.length === 0 ? (
          <p style={{ padding: '18px', textAlign: 'center', color: 'var(--text-muted)' }}>
            No matching commands or items.
          </p>
        ) : (
          filtered.map((item) => (
            <button
              key={item.id}
              type="button"
              className="cmd-item"
              onClick={() => execute(item)}
            >
              <span>{item.label}</span>
              <span className="cmd-item-tag">{item.tag}</span>
            </button>
          ))
        )}
      </div>
    </dialog>
  );
}
