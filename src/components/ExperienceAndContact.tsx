import React, { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Mail, MessageCircle } from 'lucide-react'
import { EXPERIENCES, type Lang, PROFILE, SOCIAL_LINKS, UI_COPY } from '../data/portfolio'
import { Sparkle } from './BrandMarks'
import { ScrollReveal } from './ScrollReveal'

interface ExperienceAndContactProps {
  lang: Lang
}

export const ExperienceAndContact: React.FC<ExperienceAndContactProps> = ({ lang }) => {
  const [emailCopied, setEmailCopied] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {})
    setEmailCopied(true)
    window.setTimeout(() => setEmailCopied(false), 1800)
  }

  return (
    <>
      {/* EXPERIENCE TIMELINE (Slide 5 Homage) */}
      <section id="experience" className="bg-white py-12 sm:py-16 border-b border-[#1E1E24]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <ScrollReveal distance={22}>
                <h2 className="heading-tight text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1E1E24]">
                  {UI_COPY.experience.titleBold[lang]}
                </h2>
                <p className="heading-tight text-2xl sm:text-3xl font-medium text-[#52525B] mt-1">
                  {UI_COPY.experience.titleRegular[lang]}
                </p>
                <p className="mt-3 text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {UI_COPY.experience.subtitle[lang]}
                </p>
              </ScrollReveal>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#1E1E24]/12 border-y border-[#1E1E24]/12">
              {EXPERIENCES.map((exp, idx) => (
                <ScrollReveal
                  key={`${exp.period}-${exp.company}`}
                  delay={Math.min(idx * 65, 220)}
                  distance={20}
                  className="py-5 sm:py-6 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-start"
                >
                  <div className="sm:col-span-3">
                    <span className="font-mono text-xs sm:text-sm font-semibold text-[#52525B]">
                      {exp.period}
                    </span>
                  </div>
                  <div className="sm:col-span-9 space-y-1">
                    <h3 className="font-display font-bold text-base sm:text-lg text-[#1E1E24]">
                      {exp.role[lang]}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-[#52525B]">{exp.company}</p>
                    <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed pt-0.5">
                      {exp.highlight[lang]}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING 50/50 SPLIT CTA (Slide 29 Iconic Finale) */}
      <section id="contact" className="bg-[#F4FF7D]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Yellow Editorial CTA Panel */}
          <div className="px-5 sm:px-10 lg:px-14 xl:px-20 py-12 sm:py-16 lg:py-18 flex flex-col justify-between gap-8">
            <ScrollReveal className="space-y-5 max-w-xl" distance={24}>
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#1E1E24]/75">
                <Sparkle className="w-3.5 h-3.5" color="#1E1E24" />
                <span>{UI_COPY.contact.eyebrow[lang]}</span>
              </div>

              <h2 className="display-tight text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-[#1E1E24]">
                {UI_COPY.contact.headline[lang]}
              </h2>

              <p className="text-sm sm:text-base text-[#1E1E24]/80 leading-relaxed">
                {UI_COPY.contact.subtitle[lang]}
              </p>

              {/* Direct Action Buttons */}
              <div className="flex flex-wrap gap-2.5 pt-1">
                <a
                  id="contact-whatsapp-btn"
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#1E1E24] hover:bg-[#2F2F39] text-[#F4FF7D] font-bold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{UI_COPY.contact.whatsappBtn[lang]}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  id="contact-email-btn"
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-[#1E1E24] text-[#1E1E24] hover:text-white border border-[#1E1E24]/15 font-bold text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>{UI_COPY.contact.emailBtn[lang]}</span>
                </a>

                <button
                  id="contact-copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-[#1E1E24]/8 hover:bg-[#1E1E24]/15 text-[#1E1E24] font-semibold text-sm transition-colors cursor-pointer"
                >
                  {emailCopied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>
                    {emailCopied
                      ? UI_COPY.contact.emailCopied[lang]
                      : UI_COPY.contact.copyEmail[lang]}
                  </span>
                </button>
              </div>
            </ScrollReveal>

            {/* Direct Contact Metadata + PDF Download + Optional Socials */}
            <ScrollReveal delay={100} distance={20} className="pt-6 border-t border-[#1E1E24]/15 space-y-4 max-w-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-0.5 text-sm sm:text-base font-semibold text-[#1E1E24]">
                  <p>{PROFILE.phoneDisplay}</p>
                  <p>{PROFILE.email}</p>
                </div>

                <a
                  id="contact-download-pdf-btn"
                  href={PROFILE.pdfHref}
                  download="Dwiyana-Dharmayasa-Portfolio-2026.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#1E1E24]/25 hover:bg-[#1E1E24] hover:text-[#F4FF7D] text-[#1E1E24] text-xs sm:text-sm font-bold transition-colors self-start sm:self-center"
                >
                  <Download className="w-4 h-4" />
                  <span>
                    {UI_COPY.contact.downloadPdf[lang]} ({PROFILE.pdfSizeLabel})
                  </span>
                </a>
              </div>

              {SOCIAL_LINKS.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-[#1E1E24]/10 hover:bg-[#1E1E24] text-[#1E1E24] hover:text-[#F4FF7D] text-xs font-semibold transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  ))}
                </div>
              )}
            </ScrollReveal>
          </div>

          {/* Right Full Studio Portrait Panel (Slide 29 Photo — distinct from About close-up) */}
          <div className="relative bg-[#0B1218] min-h-[360px] sm:min-h-[440px] lg:min-h-full overflow-hidden">
            <img
              src={PROFILE.portraitStudio}
              alt="Dwiyana Dharmayasa Studio Portrait"
              className="w-full h-full object-cover object-top"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* MINIMAL FOOTER */}
      <footer className="bg-[#1E1E24] text-white/75 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm">
          <p>
            © 2026 <strong className="text-white">{PROFILE.name}</strong> · {PROFILE.location}
          </p>
          <Sparkle className="w-4 h-4" color="#F4FF7D" />
          <a
            id="footer-back-to-top"
            href="#top"
            className="inline-flex items-center gap-1.5 text-white/80 hover:text-[#F4FF7D] font-medium transition-colors"
          >
            <span>{UI_COPY.contact.backToTop[lang]}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </footer>
    </>
  )
}
