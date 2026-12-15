import { useEffect, useState } from 'react'
import { AiExplorationSection } from './components/AiExplorationSection'
import { BrandSyncSection } from './components/BrandSyncSection'
import { ContentDesignSection } from './components/ContentDesignSection'
import { ExperienceAndContact } from './components/ExperienceAndContact'
import { HeroAndAbout } from './components/HeroAndAbout'
import {
  CaseStudyModal,
  ImageLightbox,
  type LightboxImage,
  ReelDetailModal,
} from './components/LightboxAndModal'
import { Navbar } from './components/Navbar'
import { useSmoothScroll } from './components/ScrollReveal'
import type { Lang, ShortVideoItem, StaticProject } from './data/portfolio'

export function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('dwiyana-portfolio-lang')
      return saved === 'id' ? 'id' : 'en'
    } catch {
      return 'en'
    }
  })

  const [selectedProject, setSelectedProject] = useState<StaticProject | null>(null)
  const [selectedReel, setSelectedReel] = useState<ShortVideoItem | null>(null)
  const [lightboxState, setLightboxState] = useState<{
    images: LightboxImage[]
    index: number
  } | null>(null)

  const hasActiveModal = Boolean(selectedProject || selectedReel || lightboxState)
  useSmoothScroll(hasActiveModal)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('dwiyana-portfolio-lang', lang)
    } catch {
      // ignore storage quota errors
    }
  }, [lang])

  const openLightbox = (images: LightboxImage[], index: number) => {
    setLightboxState({ images, index })
  }

  return (
    <div className="min-h-screen bg-white text-[#1E1E24]">
      <Navbar lang={lang} onChangeLang={setLang} />

      <main>
        <HeroAndAbout lang={lang} />
        <BrandSyncSection lang={lang} onOpenLightbox={openLightbox} />
        <ContentDesignSection
          lang={lang}
          onSelectProject={setSelectedProject}
          onSelectReel={setSelectedReel}
        />
        <AiExplorationSection lang={lang} onOpenLightbox={openLightbox} />
        <ExperienceAndContact lang={lang} />
      </main>

      <CaseStudyModal
        key={selectedProject?.id ?? 'closed'}
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />

      <ReelDetailModal
        reel={selectedReel}
        lang={lang}
        onClose={() => setSelectedReel(null)}
      />

      <ImageLightbox
        images={lightboxState?.images ?? []}
        activeIndex={lightboxState ? lightboxState.index : null}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIdx) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
        }
      />
    </div>
  )
}

export default App
