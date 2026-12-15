import { ArrowRight } from 'lucide-react';

export default function TalkBanner() {
  return (
    <section className="talk-banner" aria-label="Freelance availability">
      <div className="container">
        <div className="talk-banner-inner">
          <h2>
            I&apos;m available for freelance work
            <span className="talk-cursor" aria-hidden="true" />
          </h2>
          <a href="#contact" className="btn-primary">
            <span>Contact Me</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
