import { useState, useEffect } from 'react'
import { CodeXml } from "lucide-react"

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Tech Stack', href: '#tech-stack' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)

      // Scrollspy
      const sections = navLinks.map((l) => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) {
            setActiveSection(sections[i])
            return
          }
        }
      }
      setActiveSection('')
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
        ? 'glass shadow-lg shadow-black/20'
        : 'bg-transparent'
        }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className="flex items-center gap-2 group"
        >
          <span
            className="text-sm px-2 py-1 rounded border transition-colors duration-300"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--accent-purple)',
            }}
          >
            <CodeXml />
          </span>
          <span
            className="font-semibold text-sm tracking-wide"
            style={{ color: 'var(--text-primary)', fontFamily: 'var(--mono)' }}
          >
            DevPortfolio
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavClick(link.href)
                }}
                className="group relative text-sm transition-colors duration-300 hover:text-white pb-1"
                style={{
                  color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
                  fontFamily: 'var(--mono)',
                }}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-0 right-0 h-[2px] rounded-full transition-transform duration-300 origin-center 
                    ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                    }`}
                  style={{ background: 'var(--accent-purple)' }}
                />
              </a>
            );
          })}
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span
            className={`block w-5 h-[2px] rounded transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-[7px]' : ''
              }`}
            style={{ background: 'var(--text-primary)' }}
          />
          <span
            className={`block w-5 h-[2px] rounded transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''
              }`}
            style={{ background: 'var(--text-primary)' }}
          />
          <span
            className={`block w-5 h-[2px] rounded transition-all duration-300 ${mobileOpen ? '-rotate-45 translate-y-[-7px]' : ''
              }`}
            style={{ background: 'var(--text-primary)' }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
          }`}
        style={{ background: 'rgba(10, 10, 15, 0.95)' }}
      >
        <div className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault()
                handleNavClick(link.href)
              }}
              className="text-sm transition-colors duration-300"
              style={{
                color:
                  activeSection === link.href.replace('#', '')
                    ? 'var(--text-primary)'
                    : 'var(--text-muted)',
                fontFamily: 'var(--mono)',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
