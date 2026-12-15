import React, { useMemo, useState } from 'react'
import { ArrowUpRight, ChevronDown, Layers, Play } from 'lucide-react'
import {
  type BrandKey,
  CONTENT_METRICS,
  CONTENT_WORKFLOW,
  type Lang,
  LONG_VIDEO_SERIES,
  SHORT_VIDEOS,
  type ShortVideoItem,
  STATIC_PROJECTS,
  type StaticProject,
  UI_COPY,
} from '../data/portfolio'
import { ChapterBanner } from './BrandMarks'
import { MagneticCard } from './MagneticCard'
import { ScrollReveal } from './ScrollReveal'

type FormatFilter = 'all' | 'static' | 'reels' | 'youtube'
type BrandFilter = 'all' | BrandKey

interface ContentDesignSectionProps {
  lang: Lang
  onSelectProject: (project: StaticProject) => void
  onSelectReel: (reel: ShortVideoItem) => void
}

export const ContentDesignSection: React.FC<ContentDesignSectionProps> = ({
  lang,
  onSelectProject,
  onSelectReel,
}) => {
  const [format, setFormat] = useState<FormatFilter>('all')
  const [brand, setBrand] = useState<BrandFilter>('all')

  const filteredStatic = useMemo(() => {
    if (format !== 'all' && format !== 'static') return []
    return STATIC_PROJECTS.filter((p) => brand === 'all' || p.brand === brand)
  }, [format, brand])

  const filteredReels = useMemo(() => {
    if (format !== 'all' && format !== 'reels') return []
    return SHORT_VIDEOS.filter((v) => brand === 'all' || v.brand === brand)
  }, [format, brand])

  const showYoutube = useMemo(() => {
    if (format !== 'all' && format !== 'youtube') return false
    return brand === 'all' || LONG_VIDEO_SERIES.brand === brand
  }, [format, brand])

  const hasResults = filteredStatic.length > 0 || filteredReels.length > 0 || showYoutube

  const formatButtons: { key: FormatFilter; label: string; count: number }[] = [
    {
      key: 'all',
      label: UI_COPY.contentDesign.filterAll[lang],
      count: STATIC_PROJECTS.length + SHORT_VIDEOS.length + 1,
    },
    {
      key: 'static',
      label: UI_COPY.contentDesign.filterStatic[lang],
      count: STATIC_PROJECTS.length,
    },
    {
      key: 'reels',
      label: UI_COPY.contentDesign.filterReels[lang],
      count: SHORT_VIDEOS.length,
    },
    { key: 'youtube', label: UI_COPY.contentDesign.filterYoutube[lang], count: 1 },
  ]

  const brandOptions: { key: BrandFilter; label: string }[] = [
    { key: 'all', label: UI_COPY.contentDesign.allBrands[lang] },
    { key: 'Yayasan Tawakkal', label: 'Yayasan Tawakkal' },
    { key: 'PT. Daker Jaya Abadi', label: 'PT. Daker Jaya Abadi' },
    { key: "Pap's Gym", label: "Pap's Gym" },
  ]

  return (
    <section aria-labelledby="content-design-heading">
      <ChapterBanner
        id="content-design"
        number={UI_COPY.contentDesign.chapterNum}
        title={UI_COPY.contentDesign.chapterTitle[lang]}
      />

      <div className="bg-white py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 space-y-9 sm:space-y-10">
          {/* Headline + Metrics Strip */}
          <div className="space-y-6">
            <ScrollReveal distance={22}>
              <div className="max-w-3xl space-y-2.5">
                <h3
                  id="content-design-heading"
                  className="heading-tight text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#1E1E24]"
                >
                  {UI_COPY.contentDesign.headline[lang]}
                </h3>
                <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
                  {UI_COPY.contentDesign.lead[lang]}
                </p>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {CONTENT_METRICS.map((metric, idx) => (
                <ScrollReveal
                  key={metric.value}
                  delay={idx * 80}
                  className={`rounded-2xl p-5 border ${
                    metric.highlight
                      ? 'bg-[#F4FF7D] border-[#1E1E24]/15'
                      : 'surface-paper border-[#1E1E24]/10'
                  }`}
                >
                  <p className="display-tight text-3xl sm:text-4xl font-extrabold text-[#1E1E24]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-[#1E1E24]/80 leading-snug">
                    {metric.label[lang]}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* 3-Step Content Production Workflow */}
          <div className="pt-6 border-t border-[#1E1E24]/10">
            <ScrollReveal distance={18}>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#71717A] mb-3.5">
                {UI_COPY.contentDesign.workflowTitle[lang]}
              </p>
            </ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {CONTENT_WORKFLOW.map((step, idx) => (
                <ScrollReveal
                  key={step.step}
                  delay={idx * 80}
                  className="bg-white rounded-xl border border-[#1E1E24]/10 p-4 sm:p-5 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#52525B] bg-[#F6F6F3] px-2.5 py-0.5 rounded">
                      {step.objective[lang]}
                    </span>
                    <span className="font-mono text-xs font-bold text-[#71717A]">{step.step}</span>
                  </div>
                  <h4 className="font-display font-bold text-base text-[#1E1E24]">
                    {step.title[lang]}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#52525B] leading-relaxed">
                    {step.desc[lang]}
                  </p>
                </ScrollReveal>
              ))}
            </div>
          </div>

          {/* Inline Non-Sticky Filter Bar: Format Pills + Compact Brand Dropdown */}
          <div className="surface-paper rounded-xl border border-[#1E1E24]/10 p-2.5 sm:p-3 flex flex-col md:flex-row md:items-center justify-between gap-3">
            {/* Format Tabs */}
            <div
              className="flex flex-wrap items-center gap-1.5"
              role="group"
              aria-label="Filter by format"
            >
              {formatButtons.map((btn) => {
                const active = format === btn.key
                return (
                  <button
                    key={btn.key}
                    id={`filter-format-${btn.key}`}
                    type="button"
                    onClick={() => setFormat(btn.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#1E1E24] text-[#F4FF7D]'
                        : 'bg-white text-[#52525B] border border-[#1E1E24]/10 hover:text-[#1E1E24]'
                    }`}
                  >
                    {btn.label}{' '}
                    <span className={active ? 'text-[#F4FF7D]/80' : 'text-[#71717A]'}>
                      ({btn.count})
                    </span>
                  </button>
                )
              })}
            </div>

            {/* Compact Brand Select Dropdown */}
            <div className="flex items-center gap-2 self-start md:self-auto shrink-0">
              <label
                htmlFor="filter-brand-select"
                className="text-xs font-semibold text-[#52525B] whitespace-nowrap"
              >
                {UI_COPY.contentDesign.brandFilterLabel[lang]}
              </label>
              <div className="relative">
                <select
                  id="filter-brand-select"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value as BrandFilter)}
                  className="appearance-none bg-white border border-[#1E1E24]/15 hover:border-[#1E1E24]/35 rounded-lg pl-3 pr-8 py-1.5 text-xs sm:text-sm font-semibold text-[#1E1E24] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1E1E24]/25"
                >
                  {brandOptions.map((opt) => (
                    <option key={opt.key} value={opt.key}>
                      {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="w-3.5 h-3.5 text-[#52525B] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>

          {!hasResults && (
            <div className="surface-paper rounded-2xl p-8 text-center text-[#52525B] border border-[#1E1E24]/10">
              <p className="text-sm sm:text-base font-medium">
                {UI_COPY.contentDesign.emptyFilter[lang]}
              </p>
            </div>
          )}

          {/* STATIC DESIGN GALLERY — UNIFORM 3-COLUMN 4:3 EDGE-TO-EDGE GRID */}
          {filteredStatic.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-display font-bold text-lg sm:text-xl text-[#1E1E24]">
                  {UI_COPY.contentDesign.filterStatic[lang]}
                </h4>
                <span className="font-mono text-xs text-[#71717A]">
                  {filteredStatic.length} {lang === 'en' ? 'projects' : 'proyek'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredStatic.map((project, idx) => (
                  <ScrollReveal
                    key={project.id}
                    delay={(idx % 3) * 75}
                    className="flex"
                  >
                    <MagneticCard
                      strength={9}
                      tilt={4}
                      scale={1.016}
                      className="w-full h-full rounded-2xl"
                    >
                      <article className="group w-full h-full rounded-2xl border border-[#1E1E24]/12 bg-white overflow-hidden flex flex-col">
                    <button
                      id={`project-card-${project.id}`}
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left flex flex-col flex-1 cursor-pointer focus:outline-none"
                    >
                      {/* Uniform 4:3 Full-Bleed Visual Frame */}
                      <div
                        className={`relative w-full aspect-[4/3] overflow-hidden border-b border-[#1E1E24]/8 ${
                          project.aspectHint === 'portrait' ? 'bg-[#CA9B00]' : 'bg-[#F6F6F3]'
                        }`}
                      >
                        {project.slides && project.slides.length > 1 ? (
                          <div className="flex w-full h-full">
                            <img
                              src={project.slides[0]}
                              alt={`${project.title[lang]} slide 1`}
                              className="w-[75%] h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                              decoding="async"
                            />
                            <img
                              src={project.slides[1]}
                              alt={`${project.title[lang]} slide 2 preview`}
                              className="w-[25%] h-full object-cover object-left border-l border-white/40 transition-transform duration-300 group-hover:scale-[1.03]"
                              decoding="async"
                            />
                          </div>
                        ) : project.aspectHint === 'portrait' ? (
                          <img
                            src={project.coverImage}
                            alt={project.title[lang]}
                            className="h-full w-auto mx-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                            decoding="async"
                          />
                        ) : (
                          <img
                            src={project.coverImage}
                            alt={project.title[lang]}
                            className="w-full h-full object-cover object-left transition-transform duration-300 group-hover:scale-[1.03]"
                            decoding="async"
                          />
                        )}

                        {project.slideCount && project.slideCount > 1 && (
                          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#1E1E24]/88 text-[#F4FF7D] text-[11px] font-semibold shadow-sm">
                            <Layers className="w-3 h-3" />
                            {project.slideCount} Slides
                          </span>
                        )}
                      </div>

                      {/* Uniform Metadata Body */}
                      <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 space-y-3">
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2 text-[11px]">
                            <span className="font-bold text-[#1E1E24] truncate">
                              {project.brand}
                            </span>
                            <span className="text-[#71717A] shrink-0">{project.tag[lang]}</span>
                          </div>
                          <h5 className="font-display font-bold text-base text-[#1E1E24] leading-snug line-clamp-2 group-hover:underline decoration-[#1E1E24]/40 underline-offset-4">
                            {project.title[lang]}
                          </h5>
                          <p className="text-xs sm:text-sm text-[#52525B] line-clamp-2 leading-relaxed">
                            {project.summary[lang]}
                          </p>
                        </div>

                        <div className="pt-2.5 border-t border-[#1E1E24]/8 flex items-center justify-between text-xs font-semibold text-[#1E1E24]">
                          <span className="truncate pr-2 text-[#52525B] font-normal">
                            {project.role[lang]}
                          </span>
                          <span className="inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                            {UI_COPY.contentDesign.inspectWork[lang]}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                        </div>
                      </div>
                    </button>
                      </article>
                    </MagneticCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          )}

          {/* SHORT-FORM VIDEO REELS (9:16 POSTER STRIP — 6 COLS DESKTOP / 3 TABLET / SWIPE MOBILE) */}
          {filteredReels.length > 0 && (
            <ScrollReveal className="space-y-4 pt-2">
              <div className="flex flex-wrap items-end justify-between gap-2">
                <div>
                  <h4 className="font-display font-bold text-lg sm:text-xl text-[#1E1E24]">
                    {UI_COPY.contentDesign.filterReels[lang]}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#52525B] mt-0.5">
                    {lang === 'en'
                      ? 'Instagram Reels crafted for retention and +20% average monthly growth.'
                      : 'Instagram Reels dirancang untuk retensi dan rata-rata pertumbuhan bulanan +20%.'}
                  </p>
                </div>
                <span className="text-xs text-[#71717A]">
                  {UI_COPY.contentDesign.reelsHint[lang]}
                </span>
              </div>

              <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-5 px-5 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 lg:grid-cols-6 sm:gap-4 no-scrollbar">
                {filteredReels.map((video) => (
                  <button
                    key={video.id}
                    id={`reel-card-${video.id}`}
                    type="button"
                    onClick={() => onSelectReel(video)}
                    className="group w-[44vw] max-w-[185px] shrink-0 snap-start sm:w-auto sm:max-w-none text-left flex flex-col cursor-pointer focus:outline-none"
                  >
                    {/* Large 9:16 Vertical Poster */}
                    <MagneticCard
                      strength={8}
                      tilt={5}
                      scale={1.022}
                      className="w-full rounded-xl"
                    >
                      <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-[#1E1E24] border border-[#1E1E24]/12">
                        <img
                          src={video.thumbnail}
                          alt={video.title}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                          decoding="async"
                        />

                        {/* Subtle top tag */}
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-[#1E1E24]/80 text-white text-[10px] font-semibold backdrop-blur-xs">
                          {video.tag[lang]}
                        </span>

                        {/* Play badge + Desktop hover details */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1E24]/90 via-[#1E1E24]/25 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3">
                          <div />
                          <div className="flex justify-center">
                            <span className="w-10 h-10 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center shadow-md transition-transform duration-200 group-hover:scale-110">
                              <Play className="w-4 h-4 fill-current ml-0.5" />
                            </span>
                          </div>
                          <div className="space-y-1">
                            <p className="hidden lg:block text-[11px] text-white/90 leading-snug line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              {video.content[lang]}
                            </p>
                            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F4FF7D]">
                              <span>{UI_COPY.contentDesign.viewDetails[lang]}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </span>
                          </div>
                        </div>
                      </div>
                    </MagneticCard>

                    {/* Title & Brand directly below poster */}
                    <div className="mt-2.5 space-y-0.5 px-0.5">
                      <p className="text-[11px] font-semibold text-[#71717A] truncate">
                        {video.brand}
                      </p>
                      <h5 className="font-display font-bold text-sm text-[#1E1E24] leading-snug group-hover:underline decoration-[#1E1E24]/40 underline-offset-4">
                        {video.title}
                      </h5>
                    </div>
                  </button>
                ))}
              </div>
            </ScrollReveal>
          )}

          {/* LONG-FORM YOUTUBE (16:9) */}
          {showYoutube && (
            <ScrollReveal className="pt-2">
              <div className="surface-paper rounded-2xl border border-[#1E1E24]/12 p-5 sm:p-6 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#52525B]">
                      {LONG_VIDEO_SERIES.brand} · {LONG_VIDEO_SERIES.tag[lang]}
                    </p>
                    <h4 className="heading-tight text-2xl sm:text-3xl font-extrabold text-[#1E1E24] mt-1">
                      {LONG_VIDEO_SERIES.title}
                    </h4>
                  </div>

                  <a
                    id="watch-fitrah-series"
                    href={LONG_VIDEO_SERIES.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#32323D] text-[#F4FF7D] text-sm font-semibold transition-colors shrink-0"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span>{UI_COPY.contentDesign.watchSeries[lang]}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>

                {/* 2 High-CTR Episode Thumbnails side-by-side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {LONG_VIDEO_SERIES.thumbnails.map((thumb) => (
                    <MagneticCard
                      key={thumb.label}
                      strength={9}
                      tilt={3.5}
                      scale={1.016}
                      className="rounded-xl"
                    >
                      <a
                        href={LONG_VIDEO_SERIES.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative block w-full h-full rounded-xl overflow-hidden border border-[#1E1E24]/12 bg-[#1E1E24]"
                      >
                        <img
                          src={thumb.image}
                          alt={thumb.label}
                          className="w-full aspect-video object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                          decoding="async"
                        />
                        <div className="absolute inset-0 bg-[#1E1E24]/0 group-hover:bg-[#1E1E24]/35 transition-colors flex items-center justify-center">
                          <span className="opacity-0 group-hover:opacity-100 transition-opacity w-12 h-12 rounded-full bg-[#F4FF7D] text-[#1E1E24] flex items-center justify-center shadow-lg">
                            <Play className="w-5 h-5 fill-current ml-0.5" />
                          </span>
                        </div>
                        <div className="bg-white px-4 py-2 border-t border-[#1E1E24]/8">
                          <p className="text-xs sm:text-sm font-semibold text-[#1E1E24]">
                            {thumb.label}
                          </p>
                        </div>
                      </a>
                    </MagneticCard>
                  ))}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs sm:text-sm text-[#52525B]">
                  <p className="leading-relaxed">{LONG_VIDEO_SERIES.content[lang]}</p>
                  <p className="leading-relaxed">
                    <strong className="text-[#1E1E24]">
                      {UI_COPY.contentDesign.roleLabel[lang]}:
                    </strong>{' '}
                    {LONG_VIDEO_SERIES.role[lang]}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          )}
        </div>
      </div>
    </section>
  )
}
