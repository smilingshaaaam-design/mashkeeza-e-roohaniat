'use client'

import Image, { type ImageProps } from 'next/image'
import { createContext, useContext, useEffect, useState, type AnchorHTMLAttributes, type ReactNode } from 'react'
import { SparkleCursor } from './magic/sparkle-cursor'
import fields from '@/lib/customization-fields.json'

type Options = Record<string, string>
const OptionsContext = createContext<Options>({})
export const useSiteOptions = () => useContext(OptionsContext)
const api = 'https://mashkeeza-cms-api.smilingshaaaam.workers.dev'
const artwork = { masthead: '--custom-masthead', headerImage: '--custom-header-image', footerArt: '--custom-footer-art', footerScenery: '--custom-footer-scenery' }
function safeValue(kind: string, value: unknown): value is string {
  if (typeof value !== 'string' || value.length > 8000) return false
  if (kind === 'image' || kind === 'link') {
    if (/[\s\\<>"'()]/.test(value)) return false
    return /^https:\/\//i.test(value) || /^\/(?!\/)/.test(value) || (kind === 'link' && /^(#|mailto:|tel:)/i.test(value))
  }
  if (kind === 'color') return /^#[0-9a-f]{6}$/i.test(value)
  if (kind === 'size' || kind === 'seconds') return /^\d{1,2}$/.test(value) && Number(value) >= 1 && Number(value) <= (kind === 'seconds' ? 60 : 90)
  if (kind === 'email') return /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(value)
  if (kind === 'toggle') return value === 'on' || value === 'off'
  return true
}
export function WebsiteOptions({ children }: { children: ReactNode }) {
  const [values, setValues] = useState<Options>({})
  useEffect(() => {
    const controller = new AbortController()
    fetch(api + '/public/design', { signal: controller.signal, cache: 'no-store' })
      .then(async r => r.ok ? (await r.json()).settings?.website_options?.values : null)
      .then(data => {
        if (!data) return
        const safe: Options = {}
        for (const {key, type} of fields) if (safeValue(type, data[key])) safe[key] = data[key]
        setValues(safe)
      }).catch(() => {})
    return () => controller.abort()
  }, [])
  useEffect(() => {
    const style = document.documentElement.style
    for (const [key, property] of Object.entries(artwork)) {
      if (values[key]) style.setProperty(property, 'url("' + values[key] + '")')
    }
    const numeric = { gallerySize:'--workspace-gallery-size', readerSize:'--workspace-reader-size', cardGap:'--workspace-card-gap' }
    for (const [key, property] of Object.entries(numeric)) if(values[key]) style.setProperty(property,values[key]+'px')
    if(values.readerColor) style.setProperty('--workspace-reader-color',values.readerColor)
    if(values.galleryColor) style.setProperty('--workspace-gallery-color',values.galleryColor)
    document.documentElement.toggleAttribute('data-gallery-size',Boolean(values.gallerySize))
    return () => { document.documentElement.removeAttribute('data-gallery-size'); for(const property of [...Object.values(numeric),'--workspace-reader-color','--workspace-gallery-color'])style.removeProperty(property); for (const property of Object.values(artwork)) style.removeProperty(property) }
  }, [values])
  return <OptionsContext.Provider value={values}>{children}{values.cursor !== 'off' && <SparkleCursor />}</OptionsContext.Provider>
}
export function CustomText({name, children}: {name: string, children: ReactNode}) {
  return useSiteOptions()[name] ?? children
}
export function OptionGate({name, children}: {name: string, children: ReactNode}) {
  return useSiteOptions()[name] === 'off' ? null : children
}
export function SceneImage({name, ...props}: ImageProps & {name: string}) {
  const value = useSiteOptions()[name]
  return <Image {...props} src={value || props.src} />
}

export function CustomLink({name,href,...props}: AnchorHTMLAttributes<HTMLAnchorElement> & {name:string}) {
  return <a {...props} href={useSiteOptions()[name] || href} />
}
