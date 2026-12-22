import { ArrowUp } from 'lucide-react';
import { LocaleContent, profile } from '../data/portfolio';

interface FooterProps {
  t: LocaleContent['footer'];
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="footer">
      <div className="wrap">
        <img
          src="./orange-cat.svg"
          className="footer-cat"
          alt=""
          aria-hidden="true"
          draggable={false}
        />
        <hr className="footer__rule" aria-hidden="true" />
        <div className="footer__inner">
          <a href="#top" className="brand" aria-label={profile.fullName}>
            {profile.shortName}
            <span className="brand__sq" aria-hidden="true" />
          </a>

          <span className="footer__copy">{t.copyright}</span>

          <a href="#top" className="footer__top">
            {t.backToTop}
            <ArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
