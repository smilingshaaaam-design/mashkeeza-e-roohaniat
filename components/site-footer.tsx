'use client'

import type { CSSProperties, FormEvent } from 'react'
import CmsText from '@/components/cms-text'
import styles from './footer.module.css'

const links: [string, string, number, number, number, number][] = [
  ["اسم اعظم", "/#topic-ism-azam", 54.0, 272.0, 103.0, 13.0],
  ["علم جفر", "/#topic-jafar", 54.0, 285.0, 103.0, 13.0],
  ["علم الاعداد", "/#topic-adad", 54.0, 298.0, 103.0, 13.0],
  ["علم نجوم", "/#topic-nujoom", 54.0, 311.0, 103.0, 13.0],
  ["دست شناسی", "/#topic-dast-shanasi", 54.0, 324.0, 103.0, 13.0],
  ["ورد و وظائف", "/#topic-wazaif", 54.0, 337.0, 103.0, 13.0],
  ["تعویذات و طلسمات", "/#topic-taweez", 54.0, 350.0, 103.0, 13.0],
  ["اسم اعظم کیلکولیٹر", "https://quran-analyzer.web.app/", 238.0, 272.0, 112.0, 15.5],
  ["ابجد کیلکولیٹر", "https://quran-analyzer.web.app/", 238.0, 287.5, 112.0, 15.5],
  ["علم الاعداد کیلکولیٹر", "https://quran-analyzer.web.app/", 238.0, 303.0, 112.0, 15.5],
  ["قرآنی تجزیہ", "https://quran-analyzer.web.app/", 238.0, 318.5, 112.0, 15.5],
  ["تمام روحانی ٹولز", "/#topic-nawaz", 238.0, 334.0, 112.0, 15.5],
  ["علمی و تحقیقی مضامین", "/#published-articles", 397.0, 272.0, 133.0, 15.5],
  ["روحانی کتب", "/#home-topic-cards", 397.0, 287.5, 133.0, 15.5],
  ["اپنا مضمون ارسال کریں", "mailto:mashkeezaeroohaniat@gmail.com", 397.0, 303.0, 133.0, 15.5],
  ["موضوع تجویز کریں", "mailto:mashkeezaeroohaniat@gmail.com", 397.0, 318.5, 133.0, 15.5],
  ["About Us", "/about", 596.0, 272.0, 96.0, 15.5],
  ["About the Founder", "/about", 596.0, 287.5, 96.0, 15.5],
  ["Our Mission", "/about", 596.0, 303.0, 96.0, 15.5],
  ["Contact Us", "/contact", 596.0, 318.5, 96.0, 15.5],
  ["Email Us", "mailto:mashkeezaeroohaniat@gmail.com", 119.0, 389.0, 80.0, 18.0],
  ["WhatsApp", "https://wa.me/393888288898", 119.0, 408.0, 90.0, 20.0],
  ["Send Message", "/contact", 236.0, 393.0, 114.0, 24.0],
  ["Facebook", "https://www.facebook.com/share/1BFMniSQRW/", 474.0, 390.0, 29.0, 31.0],
  ["YouTube", "https://youtube.com/@mashkeezaeroohaniat", 513.0, 390.0, 31.0, 31.0],
  ["WhatsApp", "https://wa.me/393888288898", 595.0, 390.0, 31.0, 31.0],
  ["Privacy Policy", "/privacy-policy", 163.0, 442.0, 84.0, 17.0],
  ["Disclaimer", "/disclaimer", 351.0, 442.0, 70.0, 17.0],
  ["Cookie Settings", "/privacy-policy#cookie-information", 510.0, 442.0, 98.0, 17.0],
]

function area(x: number, y: number, w: number, h: number): CSSProperties {
  return {
    '--x': x / 768 * 100 + '%', '--y': y / 512 * 100 + '%',
    '--w': w / 768 * 100 + '%', '--h': h / 512 * 100 + '%',
    '--sx': 768 / w * 100 + '%', '--sy': 512 / h * 100 + '%',
    '--bx': x / (768 - w) * 100 + '%', '--by': y / (512 - h) * 100 + '%',
  } as CSSProperties
}

function requestSubscription(event: FormEvent<HTMLFormElement>) {
  event.preventDefault()
  const email = new FormData(event.currentTarget).get('email')
  window.location.href = 'mailto:mashkeezaeroohaniat@gmail.com?subject=Newsletter%20subscription%20request&body=' +
    encodeURIComponent('Please subscribe ' + email + ' to the newsletter.')
}

export function SiteFooter() {
  return (
    <footer className={styles.footer} dir="ltr">
      <div className={styles.sheet} role="img" aria-label="مشکیزہ روحانیت — التماس دعا سید حسن شاہ" />
      <nav className={styles.links} aria-label="Footer">
        <form onSubmit={requestSubscription} style={{display: 'contents'}}>
          <input type="email" name="email" required aria-label="Email address" placeholder="Enter your email address" />
          <button type="submit" title="Request subscription by email" style={area(455,212,91,25)}><span>Subscribe by email</span></button>
        </form>
        {links.map(([label, href, x, y, w, h]) => (
          <a key={label + x} href={href} style={area(x,y,w,h)} aria-label={label}
            target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}
            onClick={label === 'Email Us' ? event => {
              if (window.matchMedia('(pointer: fine)').matches && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                event.preventDefault()
                window.open('https://mail.google.com/mail/u/0/?view=cm&fs=1&to=mashkeezaeroohaniat%40gmail.com', '_blank', 'noopener,noreferrer')
              }
            } : undefined}><span>{label}</span></a>
        ))}
      </nav>
      <p className={styles.credit} dir="rtl"><CmsText settingKey="site_footer" fallback="التماس دعا سید حسن شاہ" /></p>
    </footer>
  )
}
