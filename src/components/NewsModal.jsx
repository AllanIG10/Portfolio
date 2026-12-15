import { useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Share2, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';
import { useDialogModal } from '../hooks/useDialogModal';

export default function NewsModal({ article, allArticles, onSelectArticle, onClose }) {
  const [copied, setCopied] = useState(false);
  const dialogRef = useDialogModal(Boolean(article), onClose);

  const currentIdx = article
    ? allArticles.findIndex((item) => item.id === article.id)
    : -1;

  const handleCopyShare = async () => {
    if (!article) return;
    const shareText = `${article.title} — Allan Ignatius (${window.location.href})`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="portfolio-dialog"
      aria-labelledby="news-dialog-title"
      closedby="any"
    >
      {article && (
        <>
          <div className="dialog-header">
            <div>
              <span className="certificate-issuer">
                {article.organization} &bull; {article.date}
              </span>
              <h1 id="news-dialog-title">{article.title}</h1>
            </div>
            <button
              type="button"
              className="dialog-close-btn"
              onClick={onClose}
              aria-label="Close article reader"
              autoFocus
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div className="dialog-body">
            <img
              src={article.image}
              alt={article.title}
              style={{
                width: '100%',
                maxHeight: '360px',
                objectFit: 'cover',
                borderRadius: '12px',
                marginBottom: '22px',
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {article.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              {article.blockquote && (
                <blockquote
                  style={{
                    margin: 0,
                    paddingLeft: '18px',
                    borderLeft: '3px solid var(--accent)',
                    fontStyle: 'italic',
                    color: 'var(--text-primary)',
                  }}
                >
                  {article.blockquote}
                </blockquote>
              )}

              {article.closing && <p>{article.closing}</p>}
            </div>
          </div>

          <div className="dialog-footer">
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button
                type="button"
                className="btn-secondary"
                onClick={handleCopyShare}
              >
                {copied ? (
                  <>
                    <Check size={15} aria-hidden="true" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 size={15} aria-hidden="true" />
                    <span>Copy Story Summary</span>
                  </>
                )}
              </button>

              {CONTACT_INFO.socials.slice(0, 2).map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  {social.name}
                </a>
              ))}
            </div>

            {currentIdx !== -1 && (
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() =>
                    onSelectArticle(
                      allArticles[
                        (currentIdx - 1 + allArticles.length) % allArticles.length
                      ]
                    )
                  }
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  <span>Prev Story</span>
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() =>
                    onSelectArticle(allArticles[(currentIdx + 1) % allArticles.length])
                  }
                >
                  <span>Next Story</span>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
