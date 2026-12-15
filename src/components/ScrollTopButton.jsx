import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollTopButton() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setVisible(scrollTop > 280);
      setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      type="button"
      className={`scroll-progress-btn${visible ? ' is-visible' : ''}`}
      onClick={scrollToTop}
      aria-label={`Scroll to top (${Math.round(progress)}% read)`}
      style={{
        background: `conic-gradient(var(--accent) ${progress}%, var(--bg-elevated) 0)`,
        padding: '3px',
      }}
    >
      <span
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          background: 'var(--bg-elevated)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        <ArrowUp size={16} aria-hidden="true" />
      </span>
    </button>
  );
}
