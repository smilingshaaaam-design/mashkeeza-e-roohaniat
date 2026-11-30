'use client'

import { useEffect, useRef } from 'react'
import styles from './sand-gust.module.css'

export function SandGust() {
  const root = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const layer = root.current
    const stage = layer?.parentElement
    if (!layer || !stage) return
    const back = layer.querySelector<HTMLDivElement>('[data-sand-back]')!
    const front = layer.querySelector<HTMLDivElement>('[data-sand-front]')!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let visible = false
    let timer = 0
    const random = (min: number, max: number) => min + Math.random() * (max - min)

    function gust() {
      if (!stage || !visible || document.hidden || motion.matches) return
      const bounds = stage.getBoundingClientRect()
      const top = Math.max(0, -bounds.top)
      const bottom = Math.min(bounds.height, innerHeight - bounds.top)
      const targets = Array.from(stage.querySelectorAll('nav a, nav button'))
        .map(node => node.getBoundingClientRect())
        .filter(rect => rect.width && rect.top + rect.height * .4 > 0 && rect.top < innerHeight - 15)
      const target = targets[Math.floor(Math.random() * targets.length)]
      const mid = target ? target.top - bounds.top + target.height * .23 : (top + bottom) / 2
      const direction = Math.random() > .25 ? 1 : -1
      const count = bounds.width < 650 ? 75 : 145
      for (let i = 0; i < count; i++) {
        const lands = !!target && i % 4 === 0
        const x = lands ? target.left - bounds.left + target.width * random(.1,.9) : random(0,bounds.width)
        const y = lands ? mid + random(-.09,.13) * target.height : mid + random(-45,45)
        const travel = direction * random(75, Math.min(430,bounds.width * .8))
        const rise = random(6,32)
        const grain = document.createElement('i')
        grain.className = styles.grain
        grain.style.left = x + 'px'
        grain.style.top = y + 'px'
        grain.style.backgroundColor = ['#ffdfa0','#cd872e','#fff0c5','#ae7129'][i % 4]
        grain.style.width = random(1.1,2.8) + 'px'
        const surface = lands ? front : back
        surface.appendChild(grain)
        const animation = grain.animate([
          { transform: 'translate(' + -travel + 'px,0)', opacity: 0, offset: 0 },
          { transform: 'translate(' + -travel * .6 + 'px,' + -rise + 'px)', opacity: .9, offset: .26 },
          { transform: 'translate(0,0)', opacity: .85, offset: .64 },
          { transform: lands ? 'translate(1px,2px)' : 'translate(' + travel * .34 + 'px,4px)', opacity: lands ? .78 : .2, offset: .83 },
          { transform: lands ? 'translate(1px,2px)' : 'translate(' + travel * .5 + 'px,8px)', opacity: 0 }
        ], { duration: random(1900,3200), delay: random(0,680), easing: 'linear' })
        animation.onfinish = () => grain.remove()
      }
      timer = window.setTimeout(gust, random(7800,14500))
    }

    function restart() {
      window.clearTimeout(timer)
      back.replaceChildren()
      front.replaceChildren()
      if (visible && !document.hidden && !motion.matches) timer = window.setTimeout(gust, 550)
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; restart() })
    observer.observe(stage)
    document.addEventListener('visibilitychange', restart)
    motion.addEventListener('change', restart)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', restart)
      motion.removeEventListener('change', restart)
      window.clearTimeout(timer)
      back.replaceChildren()
      front.replaceChildren()
    }
  }, [])
  return <div ref={root} aria-hidden="true" className={styles.layers}>
    <div data-sand-back="" className={styles.back} />
    <div data-sand-front="" className={styles.front} />
  </div>
}
