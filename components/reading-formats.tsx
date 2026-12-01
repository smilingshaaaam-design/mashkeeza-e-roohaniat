'use client'

import { useState } from 'react'
import { MagicalScroll, isMagicalScrollEnabled, type MagicalArticle } from './magical-scroll'
import { PremiumParchment } from './premium-parchment'
import { isPremiumParchment } from './premium-parchment-settings'
import { useBookLocations, findBookLocation } from './book-links'

export function ReadingFormats({ item }: {item: MagicalArticle}) {
  const premium = isPremiumParchment(item.body)
  const scroll = isMagicalScrollEnabled(item.use_magical_scroll)
  const [surface, setSurface] = useState(premium ? 'parchment' : 'scroll')
  const book = findBookLocation(useBookLocations(), item.slug || '')
  return <>
    {((premium && scroll) || book) && <nav aria-label="مطالعے کا انداز" className="relative z-20 flex flex-wrap justify-center gap-3 bg-night p-3 text-amber-100">
      {premium && <button type="button" aria-pressed={surface === 'parchment'} onClick={() => setSurface('parchment')}>پریمیم پارچمنٹ</button>}
      {scroll && <button type="button" aria-pressed={surface === 'scroll'} onClick={() => setSurface('scroll')}>متحرک طومار</button>}
      {book && <a href={book.href}>کتاب میں پڑھیں</a>}
    </nav>}
    {surface === 'parchment' ? <PremiumParchment item={item} /> : <MagicalScroll article={item} />}
  </>
}
