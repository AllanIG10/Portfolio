import { useState } from 'react';
import { Monitor, Moon, MousePointer, Settings, Sun } from 'lucide-react';
import { ACCENT_THEMES } from '../data/portfolioData';

export default function ThemeSettings({
  scheme,
  systemPrefersDark,
  setScheme,
  accent,
  setAccent,
  magicCursor,
  setMagicCursor,
}) {
  const [isOpen, setIsOpen] = useState(false);

  const schemeOptions = [
    {
      id: 'system',
      label: `Auto (${systemPrefersDark ? 'Dark' : 'Light'})`,
      icon: Monitor,
    },
    { id: 'light', label: 'Light', icon: Sun },
    { id: 'dark', label: 'Dark', icon: Moon },
  ];

  return (
    <aside
      className={`settings-dock${isOpen ? ' is-open' : ''}`}
      aria-label="Theme and display settings"
    >
      <button
        type="button"
        className="settings-toggle-btn"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="theme-settings-panel"
        aria-label={isOpen ? 'Close theme customizer' : 'Open theme customizer'}
      >
        <Settings size={18} aria-hidden="true" />
      </button>

      <div id="theme-settings-panel" className="settings-panel" hidden={!isOpen}>
        <div className="settings-group-title">Appearance</div>
        <div className="scheme-segmented" role="group" aria-label="Color scheme">
          {schemeOptions.map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.id}
                type="button"
                className="scheme-btn"
                aria-pressed={scheme === opt.id}
                onClick={() => setScheme(opt.id)}
              >
                <Icon size={15} aria-hidden="true" />
                <span>{opt.id === 'system' ? 'System' : opt.label}</span>
              </button>
            );
          })}
        </div>
        {scheme === 'system' && (
          <p style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '-10px', marginBottom: '14px' }}>
            Following OS ({systemPrefersDark ? 'currently dark' : 'currently light'})
          </p>
        )}

        <div className="settings-group-title">Accent Color</div>
        <div className="swatch-grid" role="group" aria-label="Accent color theme">
          {ACCENT_THEMES.map((theme) => (
            <button
              key={theme.id}
              type="button"
              className="swatch-btn"
              style={{ backgroundColor: theme.color }}
              aria-label={`Use ${theme.label} accent color`}
              aria-pressed={accent === theme.id}
              onClick={() => setAccent(theme.id)}
            />
          ))}
        </div>

        <div className="settings-group-title">Interactive Cursor</div>
        <button
          type="button"
          className="btn-secondary"
          style={{ width: '100%', justifyContent: 'space-between' }}
          aria-pressed={magicCursor}
          onClick={() => setMagicCursor(!magicCursor)}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <MousePointer size={14} aria-hidden="true" />
            <span>Magic Cursor</span>
          </span>
          <strong>{magicCursor ? 'On' : 'Off'}</strong>
        </button>
      </div>
    </aside>
  );
}
