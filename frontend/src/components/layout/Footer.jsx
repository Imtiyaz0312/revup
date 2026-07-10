import React from 'react'
import { FOOTER } from '../../data/common/constants.js'

export default function Footer() {
  return (
    <footer className="bg-[#111] py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-10 mb-10 border-b border-white/10">
          <div>
            <h3
              className="font-bold logo-text text-white leading-none">
              {FOOTER.logo}
              <span className="text-[var(--color-primary-green)]">
                {FOOTER.trademark}
              </span>
            </h3>

            <p className="mt-2 text-xs text-white/30 tracking-wide">
              {FOOTER.tagline}
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-4">
            {FOOTER.links.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className="text-xs uppercase tracking-wider text-white/40 hover:text-white transition-colors duration-200"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <p className="text-xs text-white/20">
            {FOOTER.copyright}
          </p>

          <div
            className="font-black logo-text leading-none text-white/5 select-none"
            style={{
              fontSize: 'clamp(4rem, 5vw, 6rem)',
            }}
          >
            {FOOTER.watermark}
          </div>
        </div>
      </div>
    </footer>
  )
}