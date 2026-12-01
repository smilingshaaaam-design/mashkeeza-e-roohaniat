import '@/app/deewan.css'

import { OptionGate, SceneImage } from './site-customization'
import { MainNav } from '@/components/main-nav'
import { Starfield } from '@/components/magic/starfield'
import { GoldenSand } from '@/components/magic/golden-sand'
import CmsText from '@/components/cms-text'

export function SiteHeader() {
  return (
    <header className="reshmi-header relative">
      <div className="reshmi-backdrop" aria-hidden="true">
        <SceneImage name="headerImage" src="/images/hero-sky.png" alt="" fill priority className="object-cover" />
        <div aria-hidden="true" className="book-sky-texture w-full bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url(/images/book-sky.jpg)" }}>
          <OptionGate name="headerStars"><Starfield count={90} seed={53} className="inset-0" /></OptionGate>
        </div>
        <OptionGate name="headerStars"><Starfield count={110} seed={3} className="inset-0 z-[1]" /></OptionGate>
      </div>
      <svg aria-hidden="true" width="0" height="0" className="absolute pointer-events-none">
        <defs>
          <filter id="reshmi-gold-ink" colorInterpolationFilters="sRGB">
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  9.5 0 -9 0 -0.55" />
          </filter>
        </defs>
      </svg>
      <div className="reshmi-mast">
        <h1 className="reshmi-title glow-pulse">
          <img className="title-ornaments" src="/images/reshmi/title-ornaments.png" alt="" aria-hidden="true" />
          <CmsText settingKey="site_title" fallback="مشکیزہ روحانیت" />
        </h1>
        <div className="reshmi-sand"><OptionGate name="goldSand"><GoldenSand className="inset-x-0 top-0 w-full" /></OptionGate></div>
        <p className="sr-only"><CmsText settingKey="site_subtitle" fallback="علم و معرفت کا روحانی مرکز" /></p>
      </div>
      <div className="relative z-20"><MainNav /></div>
    </header>
  )
}
