import React, { useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { type Lang, PROFILE, UI_COPY } from '../data/portfolio'
import { Sparkle } from './BrandMarks'

interface NavbarProps {
  lang: Lang
  onChangeLang: (lang: Lang) => void
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onChangeLang }) => {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems = [
    { id: 'about', label: UI_COPY.nav.about[lang] },
    { id: 'brand-sync', label: UI_COPY.nav.brandSync[lang] },
    { id: 'content-design', label: UI_COPY.nav.content[lang] },
    { id: 'ai-lab', label: UI_COPY.nav.aiLab[lang] },
    { id: 'experience', label: UI_COPY.nav.experience[lang] },
    { id: 'contact', label: UI_COPY.nav.contact[lang] },
  ]

  return (
    <header
      id="site-navbar"
      className="sticky top-0 z-40 bg-white/92 backdrop-blur-md border-b border-[#1E1E24]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="h-16 sm:h-[4.25rem] flex items-center justify-between gap-3">
          {/* Brand Signature */}
          <a
            id="nav-brand"
            href="#top"
            className="flex items-center gap-2 font-display font-extrabold text-base sm:text-lg tracking-[-0.03em] text-[#1E1E24] shrink-0 group"
          >
            <span className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#1E1E24] transition-transform duration-200 group-hover:rotate-12">
              <Sparkle className="w-4 h-4" color="#F4FF7D" />
            </span>
            <span>{PROFILE.shortName}</span>
          </a>

          {/* Tablet (md+) & Laptop: ALL nav links visible directly in the top bar */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                id={`nav-link-${item.id}`}
                href={`#${item.id}`}
                className="px-2.5 lg:px-3 py-1.5 rounded-md text-xs lg:text-sm font-medium text-[#52525B] hover:text-[#1E1E24] hover:bg-[#F6F6F3] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right controls: Language Toggle + Download PDF + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center rounded-md border border-[#1E1E24]/15 bg-[#F6F6F3] p-0.5 text-xs font-semibold"
            >
              <button
                id="lang-btn-en"
                type="button"
                onClick={() => onChangeLang('en')}
                className={`px-2 py-1 rounded-[5px] transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#1E1E24] text-[#F4FF7D]'
                    : 'text-[#52525B] hover:text-[#1E1E24]'
                }`}
              >
                EN
              </button>
              <button
                id="lang-btn-id"
                type="button"
                onClick={() => onChangeLang('id')}
                className={`px-2 py-1 rounded-[5px] transition-colors cursor-pointer ${
                  lang === 'id'
                    ? 'bg-[#1E1E24] text-[#F4FF7D]'
                    : 'text-[#52525B] hover:text-[#1E1E24]'
                }`}
              >
                ID
              </button>
            </div>

            <a
              id="nav-pdf-btn"
              href={PROFILE.pdfHref}
              download="Dwiyana-Dharmayasa-Portfolio-2026.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#F4FF7D] hover:bg-[#EAF852] text-[#1E1E24] border border-[#1E1E24]/15 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{UI_COPY.nav.downloadPdf[lang]}</span>
            </a>

            {/* Mobile toggle button (< md) */}
            <button
              id="mobile-menu-toggle"
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#1E1E24]/15 text-[#1E1E24] hover:bg-[#F6F6F3] cursor-pointer"
            >
              {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile wrapped navigation bar (< md) */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="md:hidden pb-4 pt-2 border-t border-[#1E1E24]/10 flex flex-wrap gap-2 animate-fade-up"
          >
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-1.5 rounded-md bg-[#F6F6F3] hover:bg-[#F4FF7D] text-sm font-medium text-[#1E1E24] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
