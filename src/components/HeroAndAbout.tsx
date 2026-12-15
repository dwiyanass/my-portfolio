import React from 'react'
import { ArrowDownRight, ArrowRight } from 'lucide-react'
import {
  AI_TOOLS,
  CORE_TOOLS,
  type Lang,
  PROFILE,
  SERVICES,
  UI_COPY,
} from '../data/portfolio'
import { Sparkle } from './BrandMarks'
import { ScrollReveal } from './ScrollReveal'

interface HeroAndAboutProps {
  lang: Lang
}

export const HeroAndAbout: React.FC<HeroAndAboutProps> = ({ lang }) => {
  const tocItems = [
    { num: '01', href: '#brand-sync', label: UI_COPY.brandSync.chapterTitle[lang] },
    { num: '02', href: '#content-design', label: UI_COPY.contentDesign.chapterTitle[lang] },
    { num: '03', href: '#ai-lab', label: UI_COPY.aiLab.chapterTitle[lang] },
  ]

  return (
    <div id="top">
      {/* 1. UNIFIED HERO & ABOUT — 1-SCREEN EDITORIAL INTRO WITH ILLUSTRATED PORTRAIT */}
      <section id="about" className="bg-white border-b border-[#1E1E24]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-6 sm:pt-10 lg:pt-12 pb-10 sm:pb-12 lg:pb-14 space-y-5 sm:space-y-6">
          {/* Unified Hero Intro + Illustrated Portrait */}
          <ScrollReveal distance={24} duration={700}>
            <div className="flex items-center justify-between gap-3.5 sm:gap-5 md:grid md:grid-cols-12 md:gap-8 lg:gap-12 md:items-center">
              <div className="min-w-0 flex-1 md:col-span-7 space-y-2.5 sm:space-y-3.5">
                {/* Main H1 Greeting & Name */}
                <h1 className="space-y-0.5 sm:space-y-1">
                  <span className="block display-tight text-[99px] leading-[91.599998px]! font-extrabold text-[#1E1E24]">
                    {UI_COPY.hero.greeting[lang]}
                  </span>
                  <span className="block pt-[5px] heading-tight text-lg sm:text-3xl lg:text-[2.5rem] font-semibold text-[#1E1E24]">
                    {UI_COPY.hero.introTitle[lang]}
                  </span>
                </h1>

                {/* Lead + Bio */}
                <p className="text-xs sm:text-lg font-medium text-[#1E1E24] leading-relaxed">
                  {UI_COPY.hero.lead[lang]}
                </p>

                <p className="pt-[5px] text-[11px] sm:text-base text-[#52525B] leading-relaxed">
                  {UI_COPY.hero.bio[lang]}
                </p>
              </div>

              {/* Illustrated Portrait */}
              <div className="shrink-0 w-[112px] sm:w-[150px] md:w-full md:col-span-5 flex justify-end">
                <div className="relative w-full md:max-w-[280px] lg:max-w-[340px] aspect-square rounded-2xl overflow-hidden bg-white">
                  <img
                    src={PROFILE.portraitIllustrated}
                    alt="Dwiyana Dharmayasa illustrated portrait"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Unified Operational Reliability + Primary CTAs */}
          <ScrollReveal delay={110} distance={22} duration={700}>
            <div className="pt-4 border-t border-[#1E1E24]/10 flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
              {/* Compact Operational Reliability block */}
              <div className="flex-1 min-w-0 surface-paper rounded-xl p-3.5 sm:p-4 border border-[#1E1E24]/10">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] text-[#1E1E24] mb-1">
                  <Sparkle className="w-3.5 h-3.5" color="#1E1E24" />
                  <span>{UI_COPY.hero.workingEdgeLabel[lang]}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                  {UI_COPY.hero.workingEdgeBody[lang]}
                </p>
              </div>

              {/* Primary CTAs */}
              <div className="flex flex-col gap-2.5 shrink-0">
                <a
                  id="hero-explore-btn"
                  href="#brand-sync"
                  className="inline-flex items-center justify-between gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#2F2F38] text-[#F4FF7D] font-semibold text-xs sm:text-sm transition-colors"
                >
                  <span>{UI_COPY.hero.ctaPrimary[lang]}</span>
                  <ArrowDownRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </a>
                <a
                  id="hero-contact-btn"
                  href="#contact"
                  className="inline-flex items-center justify-between gap-2 px-4 sm:px-5 py-2.5 rounded-lg bg-[#F4FF7D] hover:bg-[#EAF852] text-[#1E1E24] font-semibold text-xs sm:text-sm border border-[#1E1E24]/15 transition-colors"
                >
                  <span>{UI_COPY.hero.ctaSecondary[lang]}</span>
                  <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 3. SLIM DARK INDEX BAND */}
      <section className="bg-[#1E1E24] text-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-7 sm:py-9">
          <ScrollReveal distance={24} duration={680}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center">
              <div className="lg:col-span-4">
                <h2 className="heading-tight text-2xl sm:text-3xl font-bold text-white">
                  {UI_COPY.hero.tocTitle[lang]}
                </h2>
              </div>

              <div className="lg:col-span-8 divide-y divide-white/12 border-y border-white/12">
                {tocItems.map((item) => (
                  <a
                    key={item.num}
                    href={item.href}
                    className="group py-3 sm:py-3.5 flex items-center justify-between gap-4 transition-colors hover:text-[#F4FF7D]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#F4FF7D]">
                        {item.num}
                      </span>
                      <span className="font-display text-base sm:text-xl font-semibold tracking-[-0.02em]">
                        {item.label}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 shrink-0 text-white/50 group-hover:text-[#F4FF7D] group-hover:translate-x-1 transition-all" />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* 4. COMPACT 2-COLUMN CAPABILITIES & TOOLS */}
      <section className="surface-paper py-10 sm:py-14 border-b border-[#1E1E24]/10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: What I Do — 8 numbered services */}
            <ScrollReveal className="lg:col-span-7 space-y-5" distance={26}>
              <div>
                <h2 className="heading-tight text-3xl sm:text-4xl font-extrabold text-[#1E1E24]">
                  {UI_COPY.capabilities.titleBold[lang]}{' '}
                  <span className="font-medium text-[#52525B]">
                    {UI_COPY.capabilities.titleRegular[lang]}
                  </span>
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#52525B] leading-relaxed max-w-2xl">
                  {UI_COPY.capabilities.description[lang]}
                </p>
              </div>

              <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-[#1E1E24]/12">
                {SERVICES.map((service, idx) => (
                  <li
                    key={service.en}
                    className="py-3 border-b border-[#1E1E24]/10 flex items-baseline gap-3"
                  >
                    <span className="font-mono text-xs font-semibold text-[#71717A] shrink-0">
                      0{idx + 1}
                    </span>
                    <span className="font-display font-bold text-sm sm:text-base text-[#1E1E24]">
                      {service[lang]}
                    </span>
                  </li>
                ))}
              </ol>
            </ScrollReveal>

            {/* Right: Tools I'm Fluent In */}
            <ScrollReveal
              delay={110}
              distance={26}
              className="lg:col-span-5 bg-white rounded-2xl border border-[#1E1E24]/10 p-5 sm:p-6 space-y-5"
            >
              <div>
                <h3 className="heading-tight text-2xl sm:text-3xl font-extrabold text-[#1E1E24]">
                  {UI_COPY.capabilities.toolsTitleBold[lang]}{' '}
                  <span className="font-medium text-[#52525B]">
                    {UI_COPY.capabilities.toolsTitleRegular[lang]}
                  </span>
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#52525B] leading-relaxed">
                  {UI_COPY.capabilities.toolsNote[lang]}
                </p>
              </div>

              <div className="space-y-4 pt-1">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#71717A] mb-2.5">
                    {UI_COPY.capabilities.toolsGroupCore[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {CORE_TOOLS.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg bg-[#F6F6F3] border border-[#1E1E24]/10 text-xs sm:text-sm font-semibold text-[#1E1E24]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#1E1E24]/8">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#71717A] mb-2.5">
                    {UI_COPY.capabilities.toolsGroupAi[lang]}
                  </p>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {AI_TOOLS.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1.5 rounded-lg bg-[#1E1E24] text-[#F4FF7D] text-xs sm:text-sm font-semibold"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </div>
  )
}
