'use client'

import { ArticleRichBody } from './article-rich-body'
import { RelatedTopics } from './related-topics'

type Item = { title: string; slug?: string; excerpt?: string | null; body?: string | null }

export function PremiumParchment({ item }: { item: Item }) {
  return <article className="premium-sheet" lang="ur" dir="rtl">
    <link rel="stylesheet" href="/parchment/reader.css" precedence="parchment" />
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
