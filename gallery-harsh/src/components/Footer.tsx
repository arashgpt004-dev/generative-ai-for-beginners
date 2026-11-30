import { Link } from 'react-router-dom'
import { site } from '../data/site'
import { socialIcon } from './Icons'

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" className="brand">
              <span className="brand__name">{site.brand}</span>
              <span className="brand__latin">{site.brandLatin}</span>
            </Link>
            <p className="site-footer__tagline">{site.tagline}</p>
          </div>

          <nav className="site-footer__nav" aria-label="ناوبری پانویس">
            {site.footerLinks.map((link) => (
              <Link key={link.to} to={link.to}>
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          <div className="social">
            {site.social.map((item) => (
              <a
                key={item.label}
                href={item.href}
                aria-label={item.label}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {socialIcon(item.icon)}
              </a>
            ))}
          </div>

          <span>تمامی حقوق این وب‌سایت محفوظ است.</span>
          <span>© ۱۴۰۵ گالری هارش</span>
        </div>
      </div>
    </footer>
  )
}
