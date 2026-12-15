import React from 'react'
import { ScrollReveal } from './ScrollReveal'

interface SparkleProps {
  className?: string
  color?: string
}

/** Iconic 4-point star motif echoing Portfolio 2026 slides */
export const Sparkle: React.FC<SparkleProps> = ({ className = 'w-5 h-5', color = '#F4FF7D' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M16 1C17.2 10.6 21.4 14.8 31 16C21.4 17.2 17.2 21.4 16 31C14.8 21.4 10.6 17.2 1 16C10.6 14.8 14.8 10.6 16 1Z"
      fill={color}
    />
  </svg>
)

interface ChapterBannerProps {
  number?: string
  title: string
  id?: string
}

/** Editorial full-bleed highlighter yellow chapter divider directly inspired by slides 7, 15, and 24 */
export const ChapterBanner: React.FC<ChapterBannerProps> = ({ title, id }) => (
  <div id={id} className="bg-[#F4FF7D] border-y border-[#1E1E24]/10">
    <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10 lg:py-12">
      <ScrollReveal distance={22} duration={650}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6">
          <div className="max-w-3xl">
            <h2 className="heading-tight text-3xl sm:text-4xl lg:text-[3.25rem] font-extrabold text-[#1E1E24]">
              {title}
            </h2>
          </div>

          {/* Minimal editorial arrow echo */}
          <svg
            viewBox="0 0 120 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-16 sm:w-22 lg:w-24 h-auto text-[#1E1E24] shrink-0 self-end"
            aria-hidden="true"
          >
            <path
              d="M4 28H112M112 28L88 6M112 28L88 50"
              stroke="currentColor"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </ScrollReveal>
    </div>
  </div>
)
