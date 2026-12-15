import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useDialogModal } from '../hooks/useDialogModal';

export default function CertificateModal({ item, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const dialogRef = useDialogModal(Boolean(item), onClose);

  useEffect(() => {
    setSlideIndex(0);
    setIsZoomed(false);
  }, [item]);

  useEffect(() => {
    if (!item || item.certificates.length <= 1) return undefined;

    const handleKey = (e) => {
      if (e.key === 'ArrowRight') {
        setSlideIndex((prev) => (prev + 1) % item.certificates.length);
      } else if (e.key === 'ArrowLeft') {
        setSlideIndex(
          (prev) => (prev - 1 + item.certificates.length) % item.certificates.length
        );
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item]);

  const activeCert = item?.certificates?.[slideIndex];

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      aria-labelledby="cert-dialog-title"
      closedby="any"
    >
      {item && activeCert && (
        <>
          <div className="dialog-header">
            <div>
              <span className="certificate-issuer">{item.issuer}</span>
              <h1 id="cert-dialog-title">{item.title}</h1>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={onClose}
              aria-label="Close certificate viewer"
              autoFocus
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="dialog-body">
            <div className={`lightbox-stage${isZoomed ? ' is-zoomed' : ''}`}>
              <img src={activeCert.image} alt={`${item.title} — ${activeCert.label}`} />
            </div>
            <p style={{ marginTop: '14px', fontSize: '14px', color: 'var(--text-secondary)' }}>
              <strong>{activeCert.label}:</strong> {item.description}
            </p>
          </div>

          <div className="dialog-footer">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {item.certificates.length > 1 && (
                <>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() =>
                      setSlideIndex(
                        (prev) =>
                          (prev - 1 + item.certificates.length) % item.certificates.length
                      )
                    }
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                    <span>Prev</span>
                  </button>
                  <span style={{ fontSize: '13px', fontWeight: 600 }}>
                    {slideIndex + 1} / {item.certificates.length}
                  </span>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() =>
                      setSlideIndex((prev) => (prev + 1) % item.certificates.length)
                    }
                    aria-label="Next certificate"
                  >
                    <span>Next</span>
                    <ChevronRight size={16} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <button
              type="button"
              className="btn-secondary"
              onClick={() => setIsZoomed((prev) => !prev)}
            >
              {isZoomed ? (
                <>
                  <ZoomOut size={16} aria-hidden="true" />
                  <span>Reset Zoom</span>
                </>
              ) : (
                <>
                  <ZoomIn size={16} aria-hidden="true" />
                  <span>Zoom In</span>
                </>
              )}
            </button>
          </div>
        </>
      )}
    </dialog>
  );
}
