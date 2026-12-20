import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { Menu, X, Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const currentYear = new Date().getFullYear()

export default function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  const nav = [['/', 'Home'], ['/projects', 'Projects'], ['/experience', 'Experience'], ['/contact', 'Contact']] as const

  return (
    <div className="app-shell">
      <header className="navbar">
        <Link className="brand" to="/" aria-label="Vamshidhar Dawoor home">
          <span className="brand-mark">VD</span>
          <span>Vamshidhar Dawoor</span>
        </Link>
        <nav className="nav-links" aria-label="Main navigation">
          {nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'}>{label}</NavLink>)}
        </nav>
        <Link className="nav-contact" to="/contact">Let's Talk <Mail size={17} /></Link>
        <button className="menu-button" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        {open && <nav className="mobile-menu" aria-label="Mobile navigation">{nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}</nav>}
      </header>
      <main><Outlet /></main>
      <footer>
        <div><Link className="brand footer-brand" to="/"><span className="brand-mark">VD</span><span>Vamshidhar Dawoor</span></Link><p>Building thoughtful digital products with engineering purpose.</p></div>
        <div className="footer-links"><span>Navigate</span>{nav.map(([to, label]) => <Link key={to} to={to}>{label}</Link>)}</div>
        <div className="footer-social">
          <span>Connect</span>
          <a href="mailto:vamshidhardawoor644@gmail.com" aria-label="Email">
            <Mail />
          </a>
          <a href="https://github.com/vamshi7941" aria-label="GitHub unavailable">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/vamshidharonline" aria-label="LinkedIn unavailable">
            <FaLinkedin />
          </a>
        </div>
        <div className="footer-bottom">© {currentYear} Vamshidhar Dawoor</div>
      </footer>
    </div>
  )
}
