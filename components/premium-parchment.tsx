'use client'

import { useLayoutEffect, useRef } from 'react'
import { ArticleRichBody } from './article-rich-body'
import { RelatedTopics } from './related-topics'

type Item = { title: string; slug?: string; excerpt?: string | null; body?: string | null }

export function PremiumParchment({ item }: { item: Item }) {
  const sheetRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const sheet = sheetRef.current
    const main = sheet?.closest('main')
    const scene = main?.parentElement
    const footer = scene?.querySelector<HTMLElement>(':scope > footer')
    const desk = sheet?.querySelector<HTMLElement>('.premium-desk')
    if (!scene || !footer || !desk || !sheet || !main) return

    function measureCity() {
      if (!footer || !desk || !scene) return
      const height = footer.getBoundingClientRect().bottom - desk.getBoundingClientRect().bottom
      scene.style.setProperty('--city-height', Math.max(0, height) + 'px')
    }
    scene.setAttribute('data-parchment-scene', '')
    measureCity()
    const observer = new ResizeObserver(measureCity)
    for (const element of [scene, main, sheet, desk, footer]) observer.observe(element)
    return () => {
      observer.disconnect()
      scene.removeAttribute('data-parchment-scene')
      scene.style.removeProperty('--city-height')
    }
  }, [])

  return <article ref={sheetRef} className="premium-sheet" lang="ur" dir="rtl">
    <link rel="stylesheet" href="/parchment/reader.css?v=20261129-seams3" precedence="parchment" />
    <div className="premium-sky" aria-hidden="true" />
    <div className="premium-writing">
      <h1>{item.title}</h1>
      {item.excerpt && <p>{item.excerpt}</p>}
      <div className="premium-body"><ArticleRichBody body={item.body} /></div>
    </div>
    <div className="premium-desk" aria-hidden="true" />
    <div className="premium-topics"><RelatedTopics slug={item.slug} /></div>
    <div className="premium-night" aria-hidden="true" />
  </article>
}
