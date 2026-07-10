import React, { useState, useEffect, useRef } from 'react'
import { NAV_LINKS, NAV_CTA, BRAND } from '../../data/common/constants.js'
import { gsap } from 'gsap'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', delay: 0.1 }
    )
  }, [])

  return (
    <nav
      ref={navRef}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-[3px] border-b border-gray-100"
      style={{ opacity: 0 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="logo-text text-black flex-shrink-0">
            {BRAND.logo}
            <span className="text-[var(--color-primary-green)]">
              {BRAND.trademark}
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="nav-link text-gray-700 hover:text-black transition-colors duration-200 whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          {/* CTA */}
          <div className="hidden md:block flex-shrink-0">
            <a
              href={NAV_CTA.href}
              className="btn-primary-text bg-primary-green text-white px-5 py-2.5 rounded-md hover:bg-green-800 transition-colors duration-200"
            >
              {NAV_CTA.label}
            </a>
          </div>
          </div>


          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span
              className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block w-6 h-0.5 bg-black transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="nav-link text-gray-700 hover:text-black hover:bg-gray-100 p-2 rounded-md transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={NAV_CTA.href}
            className="btn-primary-text bg-primary-green text-white px-5 py-2.5 rounded-md text-center"
            onClick={() => setMenuOpen(false)}
          >
            {NAV_CTA.label}
          </a>
        </div>
      )}
    </nav>
  )
}
