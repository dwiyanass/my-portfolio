import React, { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react'
import { type Lang, type ShortVideoItem, type StaticProject, UI_COPY } from '../data/portfolio'

export interface LightboxImage {
  src: string
  title: string
  subtitle?: string
}

interface ImageLightboxProps {
  images: LightboxImage[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (index: number) => void
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (activeIndex === null) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length)
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + images.length) % images.length)
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [activeIndex, images.length, onClose, onNavigate])

  if (activeIndex === null || !images[activeIndex]) return null
  const current = images[activeIndex]

  return (
    <div
      id="image-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-[#1E1E24]/92 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between text-white max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          <p className="font-display font-bold text-base sm:text-lg">{current.title}</p>
          {current.subtitle && (
            <p className="text-xs sm:text-sm text-white/65">{current.subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-3">
          {images.length > 1 && (
            <span className="font-mono text-xs text-[#F4FF7D]">
              {activeIndex + 1} / {images.length}
            </span>
          )}
          <button
            id="lightbox-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main image */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            id="lightbox-prev-btn"
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
            aria-label="Previous image"
            className="absolute left-0 sm:left-2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1E1E24]/80 hover:bg-[#F4FF7D] text-white hover:text-[#1E1E24] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={current.src}
          alt={current.title}
          className="max-h-[76vh] max-w-[92vw] sm:max-w-[82vw] object-contain rounded-xl shadow-2xl bg-white/5"
        />

        {images.length > 1 && (
          <button
            id="lightbox-next-btn"
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % images.length)}
            aria-label="Next image"
            className="absolute right-0 sm:right-2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#1E1E24]/80 hover:bg-[#F4FF7D] text-white hover:text-[#1E1E24] border border-white/15 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Subtle footer hint */}
      <p className="text-center text-xs text-white/45">
        ESC to close {images.length > 1 ? '· ← / → to browse' : ''}
      </p>
    </div>
  )
}

interface CaseStudyModalProps {
  project: StaticProject | null
  lang: Lang
  onClose: () => void
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, lang, onClose }) => {
  const [slideIdx, setSlideIdx] = useState(0)

  useEffect(() => {
    if (!project) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (project.slides && project.slides.length > 1) {
        if (e.key === 'ArrowRight') {
          setSlideIdx((prev) => (prev + 1) % project.slides!.length)
        }
        if (e.key === 'ArrowLeft') {
          setSlideIdx((prev) => (prev - 1 + project.slides!.length) % project.slides!.length)
        }
      }
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  if (!project) return null

  const hasSlides = Boolean(project.slides && project.slides.length > 1)
  const activeImage = hasSlides ? project.slides![slideIdx] : project.coverImage

  return (
    <div
      id="case-study-modal"
      role="dialog"
      aria-modal="true"
      aria-label={project.title[lang]}
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-[#1E1E24]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        data-lenis-prevent
        className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-[#1E1E24]/15 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-[#1E1E24]/10 px-5 sm:px-7 py-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#52525B]">
              {project.brand} · {project.tag[lang]}
            </p>
            <h3 className="heading-tight text-xl sm:text-2xl font-extrabold text-[#1E1E24] mt-1">
              {project.title[lang]}
            </h3>
          </div>
          <button
            id="modal-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-lg bg-[#F6F6F3] hover:bg-[#1E1E24] text-[#1E1E24] hover:text-[#F4FF7D] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visual Showcase Area */}
        <div className="bg-[#F6F6F3] p-5 sm:p-8 flex flex-col items-center justify-center relative">
          <div className="relative w-full flex items-center justify-center">
            {hasSlides && (
              <button
                id="modal-slide-prev"
                type="button"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + project.slides!.length) % project.slides!.length)
                }
                aria-label="Previous slide"
                className="absolute left-0 sm:left-2 z-10 w-10 h-10 rounded-full bg-[#1E1E24] text-[#F4FF7D] hover:bg-[#2E2E36] flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={activeImage}
              alt={project.title[lang]}
              className="max-h-[54vh] w-auto max-w-full object-contain rounded-xl shadow-md"
            />

            {hasSlides && (
              <button
                id="modal-slide-next"
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % project.slides!.length)}
                aria-label="Next slide"
                className="absolute right-0 sm:right-2 z-10 w-10 h-10 rounded-full bg-[#1E1E24] text-[#F4FF7D] hover:bg-[#2E2E36] flex items-center justify-center shadow-md cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {hasSlides && (
            <div className="mt-5 flex items-center gap-2">
              {project.slides!.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    idx === slideIdx
                      ? 'bg-[#1E1E24] text-[#F4FF7D]'
                      : 'bg-white text-[#52525B] border border-[#1E1E24]/15 hover:text-[#1E1E24]'
                  }`}
                >
                  Slide {idx + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details Footer */}
        <div className="p-5 sm:p-7 space-y-5">
          <p className="text-sm sm:text-base text-[#52525B] leading-relaxed">
            {project.summary[lang]}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1E1E24]/10 text-sm">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#71717A] mb-1">
                {UI_COPY.contentDesign.deliverableLabel[lang]}
              </p>
              <p className="font-semibold text-[#1E1E24]">{project.deliverable[lang]}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#71717A] mb-1">
                {UI_COPY.contentDesign.roleLabel[lang]}
              </p>
              <p className="font-semibold text-[#1E1E24]">{project.role[lang]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

interface ReelDetailModalProps {
  reel: ShortVideoItem | null
  lang: Lang
  onClose: () => void
}

export const ReelDetailModal: React.FC<ReelDetailModalProps> = ({ reel, lang, onClose }) => {
  useEffect(() => {
    if (!reel) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [reel, onClose])

  if (!reel) return null

  return (
    <div
      id="reel-detail-modal"
      role="dialog"
      aria-modal="true"
      aria-label={reel.title}
      data-lenis-prevent
      className="fixed inset-0 z-50 bg-[#1E1E24]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden border border-[#1E1E24]/15 shadow-2xl animate-fade-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 sm:grid-cols-12">
          {/* 9:16 Poster Preview */}
          <div className="sm:col-span-5 bg-[#141418] relative flex items-center justify-center p-4 sm:p-0">
            <img
              src={reel.thumbnail}
              alt={reel.title}
              className="w-44 sm:w-full aspect-[9/16] sm:h-full object-cover rounded-xl sm:rounded-none"
            />
          </div>

          {/* Context & Watch CTA */}
          <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#52525B]">
                    {reel.brand} · {reel.tag[lang]}
                  </p>
                  <h3 className="heading-tight text-xl sm:text-2xl font-extrabold text-[#1E1E24] mt-1">
                    {reel.title}
                  </h3>
                </div>
                <button
                  id="reel-modal-close-btn"
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="w-8 h-8 rounded-lg bg-[#F6F6F3] hover:bg-[#1E1E24] text-[#1E1E24] hover:text-[#F4FF7D] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-sm text-[#52525B] leading-relaxed">{reel.content[lang]}</p>

              <div className="pt-3 border-t border-[#1E1E24]/10 text-xs sm:text-sm">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#71717A] mb-1">
                  {UI_COPY.contentDesign.roleLabel[lang]}
                </p>
                <p className="font-semibold text-[#1E1E24]">{reel.role[lang]}</p>
              </div>
            </div>

            <a
              id="reel-modal-watch-btn"
              href={reel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1E1E24] hover:bg-[#2F2F38] text-[#F4FF7D] font-bold text-sm transition-colors"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{UI_COPY.contentDesign.watchVideo[lang]}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
