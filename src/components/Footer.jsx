import { CONTACT_INFO, PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-inner">
          <a href="#home" aria-label="Back to top">
            <img
              src={PROFILE.logoForDarkBg}
              alt="Allan Ignatius"
              style={{ maxHeight: '42px', width: 'auto' }}
            />
          </a>

          <div className="footer-socials">
            {CONTACT_INFO.socials.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                {social.name}
              </a>
            ))}
          </div>

          <p style={{ fontSize: '13px', color: '#a1a1aa' }}>
            &ldquo;Thank you for visiting my portfolio.&rdquo;
          </p>
        </div>
      </div>
    </footer>
  );
}
