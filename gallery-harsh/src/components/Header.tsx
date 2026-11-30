import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { site } from '../data/site'
import { CloseIcon, MenuIcon, SearchIcon } from './Icons'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <>
      <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
        <div className="shell site-header__inner">
          <Link to="/" className="brand" aria-label={`${site.brand} — صفحه اصلی`}>
            <span className="brand__name">{site.brand}</span>
            <span className="brand__latin">{site.brandLatin}</span>
          </Link>

          <nav className="nav" aria-label="ناوبری اصلی">
            {site.nav.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className="nav__link">
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <Link to="/search" className="icon-btn" aria-label="جستجو">
              <SearchIcon />
            </Link>
            <button
              type="button"
              className="icon-btn menu-btn"
              aria-label="منو"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <MenuIcon />
            </button>
          </div>
        </div>
      </header>

      <div className={`menu${open ? ' is-open' : ''}`} aria-hidden={!open}>
        <button
          type="button"
          className="icon-btn menu__close"
          aria-label="بستن منو"
          onClick={() => setOpen(false)}
        >
          <CloseIcon />
        </button>

        <nav aria-label="ناوبری موبایل">
          {site.nav.map((item, index) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className="menu__link"
              style={{ transitionDelay: open ? `${0.12 + index * 0.07}s` : '0s' }}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="menu__footer">
          <a href={`mailto:${site.contact.email}`} onClick={() => setOpen(false)}>
            {site.contact.email}
          </a>
        </div>
      </div>
    </>
  )
}
