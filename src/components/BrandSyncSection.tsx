import React, { useState } from 'react'
import { Check, Copy, Maximize2 } from 'lucide-react'
import { BRAND_SYNC_DATA, type Lang, UI_COPY } from '../data/portfolio'
import { ChapterBanner, Sparkle } from './BrandMarks'
import type { LightboxImage } from './LightboxAndModal'
import { MagneticCard } from './MagneticCard'
import { ScrollReveal } from './ScrollReveal'

interface BrandSyncSectionProps {
  lang: Lang
  onOpenLightbox: (images: LightboxImage[], startIndex: number) => void
}

export const BrandSyncSection: React.FC<BrandSyncSectionProps> = ({ lang, onOpenLightbox }) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null)

  const handleCopyHex = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {})
    setCopiedHex(hex)
    window.setTimeout(() => setCopiedHex(null), 1600)
  }

  const igLightboxImages: LightboxImage[] = BRAND_SYNC_DATA.igChannels.map((ch) => ({
    src: ch.image,
    title: ch.unit,
    subtitle: ch.handle,
  }))

  const templateLightboxImages: LightboxImage[] = BRAND_SYNC_DATA.templates.map((t) => ({
    src: t.image,
    title: t.title[lang],
    subtitle: `${t.unit} Tawakkal · ${t.category[lang]}`,
  }))

  return (
    <section aria-labelledby="brand-sync-heading">
      <ChapterBanner
        id="brand-sync"
        number={UI_COPY.brandSync.chapterNum}
        title={UI_COPY.brandSync.chapterTitle[lang]}
      />

      <div className="bg-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          {/* Case Study Overview Header */}
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pb-8 border-b border-[#1E1E24]/10">
              <div className="lg:col-span-8 space-y-3.5">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                  Featured Case Study · Yayasan Tawakkal
                </p>
                <h3
                  id="brand-sync-heading"
                  className="heading-tight text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1E1E24]"
                >
                  {UI_COPY.brandSync.caseHeadline[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-2xl">
                  {UI_COPY.brandSync.caseLead[lang]}
                </p>

                <ul className="flex flex-wrap gap-x-5 gap-y-2 pt-1">
                  {UI_COPY.brandSync.deliverables.map((item) => (
                    <li
                      key={item.en}
                      className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#1E1E24]"
                    >
                      <Sparkle className="w-3.5 h-3.5 shrink-0" color="#1E1E24" />
                      <span>{item[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 flex justify-center lg:justify-end">
                <div className="w-full max-w-sm rounded-2xl bg-white border border-[#1E1E24]/10 p-6 sm:p-7 flex items-center justify-center">
                  <img
                    src={BRAND_SYNC_DATA.mainLogo}
                    alt="Yayasan Tawakkal Main Unified Logo"
                    className="w-full max-h-24 sm:max-h-28 object-contain"
                  />
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* PART 01: STRATEGY & EXECUTION PLAN */}
          <div className="space-y-5">
            <ScrollReveal distance={20}>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F4FF7D] text-[#1E1E24]">
                  01
                </span>
                <h4 className="heading-tight text-xl sm:text-2xl font-extrabold text-[#1E1E24]">
                  {UI_COPY.brandSync.tabs.strategy[lang]}
                </h4>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Objectives */}
              <ScrollReveal className="bg-white rounded-2xl border border-[#1E1E24]/10 p-5 space-y-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#71717A]">
                  {UI_COPY.brandSync.objectiveLabel[lang]}
                </p>
                <div className="space-y-3">
                  {BRAND_SYNC_DATA.objectives.map((obj) => (
                    <div
                      key={obj.badge.en}
                      className="flex flex-col items-start gap-1.5 pt-2.5 first:pt-0 border-t first:border-t-0 border-[#1E1E24]/8"
                    >
                      <span className="inline-block px-2.5 py-0.5 rounded bg-[#F4FF7D] text-[#1E1E24] font-display font-bold text-xs shrink-0 self-start">
                        {obj.badge[lang]}
                      </span>
                      <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                        {obj.desc[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              {/* Execution Plan */}
              <ScrollReveal
                delay={100}
                className="surface-paper rounded-2xl border border-[#1E1E24]/10 p-5 space-y-3"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#71717A]">
                  {UI_COPY.brandSync.executionLabel[lang]}
                </p>
                <div className="space-y-3">
                  {BRAND_SYNC_DATA.executionSteps.map((step) => (
                    <div
                      key={step.step}
                      className="flex items-start gap-3 pt-2.5 first:pt-0 border-t first:border-t-0 border-[#1E1E24]/8"
                    >
                      <span className="w-6 h-6 rounded-full bg-[#1E1E24] text-[#F4FF7D] font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {step.step}
                      </span>
                      <div>
                        <h5 className="font-display font-bold text-sm text-[#1E1E24]">
                          {step.title[lang]}
                        </h5>
                        <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed mt-0.5">
                          {step.desc[lang]}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* PART 02: VISUAL IDENTITY SYSTEM */}
          <div className="pt-8 border-t border-[#1E1E24]/10 space-y-6">
            <ScrollReveal distance={20}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F4FF7D] text-[#1E1E24]">
                    02
                  </span>
                  <h4 className="heading-tight text-xl sm:text-2xl font-extrabold text-[#1E1E24]">
                    {UI_COPY.brandSync.tabs.identity[lang]}
                  </h4>
                </div>
                <span className="text-xs text-[#71717A]">{UI_COPY.brandSync.colorHint[lang]}</span>
              </div>
            </ScrollReveal>

            {/* 5 Unit Logos */}
            <ScrollReveal>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {BRAND_SYNC_DATA.unitLogos.map((unit) => (
                  <div
                    key={unit.id}
                    className="bg-white rounded-xl border border-[#1E1E24]/10 p-3.5 sm:p-4 flex flex-col items-center justify-center text-center"
                  >
                    <img
                      src={unit.image}
                      alt={unit.name}
                      className="h-20 sm:h-24 w-auto object-contain"
                      decoding="async"
                    />
                  </div>
                ))}
              </div>
            </ScrollReveal>

            {/* Interactive Compact Color Swatches */}
            <ScrollReveal delay={70}>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {BRAND_SYNC_DATA.colors.map((swatch) => {
                  const isCopied = copiedHex === swatch.hex
                  return (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      style={{ backgroundColor: swatch.hex }}
                      className={`group rounded-xl p-3.5 sm:p-4 min-h-[88px] flex flex-col justify-between text-left transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer ${
                        swatch.textLight ? 'text-white' : 'text-[#1E1E24]'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-display font-bold text-sm leading-tight truncate">
                            {swatch.name}
                          </p>
                          <p className="text-[11px] opacity-80 mt-0.5">{swatch.unit}</p>
                        </div>
                        <span className="opacity-75 group-hover:opacity-100 transition-opacity shrink-0">
                          {isCopied ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </span>
                      </div>
                      <p className="font-mono text-xs font-semibold tracking-wide mt-2.5">
                        {isCopied ? UI_COPY.brandSync.copied[lang] : swatch.hex}
                      </p>
                    </button>
                  )
                })}
              </div>
            </ScrollReveal>

            {/* Compact Supergraphics Strip */}
            <ScrollReveal delay={110}>
              <div className="surface-paper rounded-xl border border-[#1E1E24]/10 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="md:max-w-xs shrink-0">
                  <h5 className="font-display font-bold text-base text-[#1E1E24]">
                    {UI_COPY.brandSync.supergraphicsLabel[lang]}
                  </h5>
                  <p className="text-xs sm:text-sm text-[#52525B] mt-0.5 leading-relaxed">
                    {UI_COPY.brandSync.supergraphicsSub[lang]}
                  </p>
                </div>
                <div className="flex-1 bg-white rounded-lg p-3 sm:p-4 border border-[#1E1E24]/8">
                  <img
                    src={BRAND_SYNC_DATA.supergraphicsStrip}
                    alt="Yayasan Tawakkal Supergraphics Elements"
                    className="w-full max-h-24 object-contain"
                    decoding="async"
                  />
                </div>
              </div>
            </ScrollReveal>
          </div>

          {/* PART 03: 5 SYNCHRONIZED INSTAGRAM CHANNELS */}
          <ScrollReveal className="pt-8 border-t border-[#1E1E24]/10 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F4FF7D] text-[#1E1E24]">
                    03
                  </span>
                  <h4 className="heading-tight text-xl sm:text-2xl font-extrabold text-[#1E1E24]">
                    {UI_COPY.brandSync.tabs.channels[lang]}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm text-[#52525B] max-w-2xl">
                  {UI_COPY.brandSync.channelsLead[lang]}
                </p>
              </div>
              <span className="text-xs text-[#71717A]">{UI_COPY.brandSync.channelsHint[lang]}</span>
            </div>

            {/* 5-column aligned strip on desktop (zero empty holes), swipeable on mobile */}
            <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-1 -mx-5 px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 no-scrollbar">
              {BRAND_SYNC_DATA.igChannels.map((ch, idx) => (
                <button
                  key={ch.id}
                  id={`ig-channel-${ch.id}`}
                  type="button"
                  onClick={() => onOpenLightbox(igLightboxImages, idx)}
                  className="group relative w-[72vw] max-w-[260px] shrink-0 snap-start sm:w-auto sm:max-w-none rounded-xl overflow-hidden border border-[#1E1E24]/12 bg-black text-left editorial-card cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E1E24]"
                >
                  <img
                    src={ch.image}
                    alt={`${ch.unit} Instagram profile (${ch.handle})`}
                    className="w-full h-auto block bg-black rounded-2xl"
                    decoding="async"
                  />
                  <div className="px-3 py-2 bg-[#16181D] border-t border-white/10 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-white/90 truncate">
                      {ch.handle}
                    </span>
                    <Maximize2 className="w-3 h-3 text-[#F4FF7D] shrink-0 opacity-70 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>
          </ScrollReveal>

          {/* PART 04: SYSTEM RULES & 12 TEMPLATES SHOWCASE */}
          <div className="pt-8 border-t border-[#1E1E24]/10 space-y-6">
            <ScrollReveal distance={20}>
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#F4FF7D] text-[#1E1E24]">
                    04
                  </span>
                  <h4 className="heading-tight text-xl sm:text-2xl font-extrabold text-[#1E1E24]">
                    {UI_COPY.brandSync.templatesGridTitle[lang]}
                  </h4>
                </div>
                <span className="text-xs text-[#71717A]">{UI_COPY.brandSync.templatesHint[lang]}</span>
              </div>
            </ScrollReveal>

            {/* Compact System Rules + Featured Example */}
            <ScrollReveal>
              <div className="surface-paper rounded-2xl border border-[#1E1E24]/10 p-5 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-4 flex justify-center">
                  <img
                    src={BRAND_SYNC_DATA.featuredSystemImage}
                    alt="KB-RA Tawakkal Consistent Design Template Example"
                    className="w-full max-w-[240px] sm:max-w-[260px] rounded-xl shadow-sm"
                    decoding="async"
                  />
                </div>
                <div className="lg:col-span-8 space-y-3.5">
                  <h5 className="heading-tight text-xl sm:text-2xl font-extrabold text-[#1E1E24]">
                    {UI_COPY.brandSync.systemRulesTitle[lang]}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {BRAND_SYNC_DATA.systemRules.map((rule, idx) => (
                      <div
                        key={rule.title.en}
                        className="bg-white rounded-xl p-4 border border-[#1E1E24]/10 space-y-1.5"
                      >
                        <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#F4FF7D] text-[#1E1E24] inline-block">
                          0{idx + 1}
                        </span>
                        <h6 className="font-display font-bold text-sm text-[#1E1E24]">
                          {rule.title[lang]}
                        </h6>
                        <p className="text-xs text-[#52525B] leading-relaxed">{rule.desc[lang]}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>

            {/* 12-Template Interactive Grid */}
            <ScrollReveal delay={70}>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                {BRAND_SYNC_DATA.templates.map((tpl, idx) => (
                  <MagneticCard
                    key={tpl.id}
                    strength={7}
                    tilt={5}
                    scale={1.024}
                    className="rounded-xl"
                  >
                    <button
                      id={`brandsync-${tpl.id}`}
                      type="button"
                      onClick={() => onOpenLightbox(templateLightboxImages, idx)}
                      className="group relative w-full h-full block rounded-xl overflow-hidden border border-[#1E1E24]/10 bg-[#F6F6F3] text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E1E24]"
                    >
                      <img
                        src={tpl.image}
                        alt={tpl.title[lang]}
                        className="w-full aspect-[4/5] object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-[#1E1E24]/0 group-hover:bg-[#1E1E24]/45 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </span>
                      </div>
                      <div className="p-2 bg-white border-t border-[#1E1E24]/8">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#71717A]">
                          {tpl.unit}
                        </p>
                        <p className="text-xs font-semibold text-[#1E1E24] truncate">
                          {tpl.title[lang]}
                        </p>
                      </div>
                    </button>
                  </MagneticCard>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  )
}
