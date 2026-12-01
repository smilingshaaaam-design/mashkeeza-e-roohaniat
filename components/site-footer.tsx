'use client'

import type { CSSProperties, FormEvent } from 'react'
import { useSiteOptions } from './site-customization'
import CmsText from '@/components/cms-text'
import styles from './footer.module.css'

const links: [string, string, string, number, number, number, number][] = [
  ["اسم اعظم", "/#topic-ism-azam", "footer-fad0424c", 54.0, 272.0, 103.0, 13.0],
  ["علم جفر", "/#topic-jafar", "footer-a5cf0d67", 54.0, 285.0, 103.0, 13.0],
  ["علم الاعداد", "/#topic-adad", "footer-2d709af6", 54.0, 298.0, 103.0, 13.0],
  ["علم نجوم", "/#topic-nujoom", "footer-89542f70", 54.0, 311.0, 103.0, 13.0],
  ["دست شناسی", "/#topic-dast-shanasi", "footer-d041d18f", 54.0, 324.0, 103.0, 13.0],
  ["ورد و وظائف", "/#topic-wazaif", "footer-eec2be83", 54.0, 337.0, 103.0, 13.0],
  ["تعویذات و طلسمات", "/#topic-taweez", "footer-63b4f143", 54.0, 350.0, 103.0, 13.0],
  ["اسم اعظم کیلکولیٹر", "https://quran-analyzer.web.app/", "footer-ec7bfb92", 238.0, 272.0, 112.0, 15.5],
  ["ابجد کیلکولیٹر", "https://quran-analyzer.web.app/", "footer-e2a4cc74", 238.0, 287.5, 112.0, 15.5],
  ["علم الاعداد کیلکولیٹر", "https://quran-analyzer.web.app/", "footer-a40be2b9", 238.0, 303.0, 112.0, 15.5],
  ["قرآنی تجزیہ", "https://quran-analyzer.web.app/", "footer-9be02079", 238.0, 318.5, 112.0, 15.5],
  ["تمام روحانی ٹولز", "/#topic-nawaz", "footer-30d55108", 238.0, 334.0, 112.0, 15.5],
  ["علمی و تحقیقی مضامین", "/#published-articles", "footer-01a5e5d3", 397.0, 272.0, 133.0, 15.5],
  ["روحانی کتب", "/#home-topic-cards", "footer-7f7f0d31", 397.0, 287.5, 133.0, 15.5],
  ["اپنا مضمون ارسال کریں", "mailto:mashkeezaeroohaniat@gmail.com", "footer-e2ddf6e7", 397.0, 303.0, 133.0, 15.5],
  ["موضوع تجویز کریں", "mailto:mashkeezaeroohaniat@gmail.com", "footer-70389df4", 397.0, 318.5, 133.0, 15.5],
  ["About Us", "/about", "footer-1d6b7db0", 596.0, 272.0, 96.0, 15.5],
  ["About the Founder", "/about", "footer-a26770ab", 596.0, 287.5, 96.0, 15.5],
  ["Our Mission", "/about", "footer-9b91ce94", 596.0, 303.0, 96.0, 15.5],
  ["Contact Us", "/contact", "footer-df94a777", 596.0, 318.5, 96.0, 15.5],
  ["Email Us", "mailto:mashkeezaeroohaniat@gmail.com", "footer-24e6eec6", 119.0, 389.0, 80.0, 18.0],
  ["WhatsApp", "https://wa.me/393888288898", "footer-e8dd2dc4", 119.0, 408.0, 90.0, 20.0],
  ["Send Message", "/contact", "footer-cc99c2ee", 236.0, 393.0, 114.0, 24.0],
  ["Facebook", "https://www.facebook.com/share/1BFMniSQRW/", "footer-53f568e1", 474.0, 390.0, 29.0, 31.0],
  ["YouTube", "https://youtube.com/@mashkeezaeroohaniat", "footer-d867a5d8", 513.0, 390.0, 31.0, 31.0],
  ["WhatsApp", "https://wa.me/393888288898", "footer-e8dd2dc4", 595.0, 390.0, 31.0, 31.0],
  ["Privacy Policy", "/privacy-policy", "footer-de727348", 163.0, 442.0, 84.0, 17.0],
  ["Disclaimer", "/disclaimer", "footer-f92e0ebb", 351.0, 442.0, 70.0, 17.0],
  ["Cookie Settings", "/privacy-policy#cookie-information", "footer-3ff3fa9c", 510.0, 442.0, 98.0, 17.0],
]

function area(x: number, y: number, w: number, h: number): CSSProperties {
  return {
    '--x': x / 768 * 100 + '%', '--y': y / 512 * 100 + '%',
    '--w': w / 768 * 100 + '%', '--h': h / 512 * 100 + '%',
    '--sx': 768 / w * 100 + '%', '--sy': 512 / h * 100 + '%',
    '--bx': x / (768 - w) * 100 + '%', '--by': y / (512 - h) * 100 + '%',
  } as CSSProperties
}


type Brand = 'facebook' | 'whatsapp' | 'gmail' | 'instagram'

function BrandIcon({ brand, contact = false }: { brand: Brand; contact?: boolean }) {
  return (
    <svg className={contact ? styles.contactIcon : styles.brandIcon} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      {brand === 'facebook' && <>
        <circle cx="24" cy="24" r="24" fill="#0866FF"/>
        <path fill="#fff" d="M27.8 47.7V29.1h6.2l.9-7.2h-7.1v-4.6c0-2.1.6-3.5 3.6-3.5h3.8V7.4a48 48 0 0 0-5.6-.3c-5.6 0-9.4 3.4-9.4 9.6v5.2h-6.3v7.2h6.3v18.6z"/>
      </>}
      {brand === 'whatsapp' && <>
        <circle cx="24" cy="24" r="24" fill="#25D366"/>
        <path d="M12 37l2-7a13.6 13.6 0 1 1 5.7 5.3L12 37z" fill="none" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round"/>
        <path fill="#fff" d="M18 15.8c.5-.5 1.5-.5 2 .3l2 4.1c.3.6.1 1-.3 1.5l-1.4 1.5c1.4 2.8 3.1 4.4 6 5.8l1.6-1.9c.4-.5.9-.5 1.5-.2l4.1 2c.6.3.7.7.5 1.4-.6 2.2-2.4 3.4-4.6 3.2-5.6-.6-12.5-6.3-13.6-12.5-.4-2.1.2-4 2.2-5.2z"/>
      </>}
      {brand === 'gmail' && <>
        <rect width="48" height="48" rx="8" fill="#fff"/>
        <path d="M5 38V12l7 5.5V38z" fill="#4285F4"/>
        <path d="M36 38V17.5l7-5.5v26z" fill="#34A853"/>
        <path d="M5 12V9c0-3 3.5-4.5 6-2.5L24 16.7 37 6.5c2.5-2 6-.5 6 2.5v3L24 27z" fill="#EA4335"/>
        <path d="M5 12V9c0-3 3.5-4.5 6-2.5l1 1v10z" fill="#C5221F"/>
        <path d="M36 7.3l1-.8c2.5-2 6-.5 6 2.5v3l-7 5.5z" fill="#FBBC04"/>
      </>}
      {brand === 'instagram' && <>
        <defs><radialGradient id="footer-instagram-colours" cx=".2" cy="1" r="1.25"><stop offset="0" stopColor="#FFDC80"/><stop offset=".27" stopColor="#FCAF45"/><stop offset=".48" stopColor="#F77737"/><stop offset=".7" stopColor="#E1306C"/><stop offset=".88" stopColor="#833AB4"/><stop offset="1" stopColor="#405DE6"/></radialGradient></defs>
        <circle cx="24" cy="24" r="24" fill="url(#footer-instagram-colours)"/>
        <rect x="11.5" y="11.5" width="25" height="25" rx="7.5" fill="none" stroke="#fff" strokeWidth="2.7"/>
        <circle cx="24" cy="24" r="6.1" fill="none" stroke="#fff" strokeWidth="2.7"/>
        <circle cx="31.6" cy="16.5" r="1.8" fill="#fff"/>
      </>}
    </svg>
  )
}

function requestSubscription(event: FormEvent<HTMLFormElement>, mailbox: string) {
  event.preventDefault()
  const email = new FormData(event.currentTarget).get('email')
  window.location.href = 'mailto:' + mailbox + '?subject=Newsletter%20subscription%20request&body=' +
    encodeURIComponent('Please subscribe ' + email + ' to the newsletter.')
}

export function SiteFooter() {
  const options = useSiteOptions()
  return (
    <footer className={styles.footer} dir="ltr">
      <div className={styles.sheet} role="img" aria-label="مشکیزہ روحانیت — التماس دعا سید حسن شاہ" />
      <nav className={styles.links} aria-label="Footer">
        <form onSubmit={event => requestSubscription(event, options.mailbox || 'mashkeezaeroohaniat@gmail.com')} style={{display: 'contents'}}>
          <input type="email" name="email" required aria-label="Email address" placeholder="Enter your email address" />
          <button type="submit" title="Request subscription by email" style={area(455,212,91,25)}><span>Subscribe by email</span></button>
        </form>
        {links.map(([label, original, key, x, y, w, h]) => {
          const href = options[key] || original
          return (
          <a key={label + x} href={href} style={area(x,y,w,h)} aria-label={label}
            className={label === 'Email Us' || (label === 'WhatsApp' && x < 200) ? styles.contactBrand : label === 'Facebook' || (label === 'WhatsApp' && x > 200) ? styles.socialBrand : undefined}
            target={href.startsWith('https:') ? '_blank' : undefined} rel={href.startsWith('https:') ? 'noopener noreferrer' : undefined}
            onClick={label === 'Email Us' && href === original ? event => {
              if (window.matchMedia('(pointer: fine)').matches && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
                event.preventDefault()
                window.open('https://mail.google.com/mail/u/0/?view=cm&fs=1&to=mashkeezaeroohaniat%40gmail.com', '_blank', 'noopener,noreferrer')
              }
            } : undefined}>
            {label === 'Email Us' && <BrandIcon brand="gmail" contact />}
            {label === 'Facebook' && <BrandIcon brand="facebook" />}
            {label === 'WhatsApp' && <BrandIcon brand="whatsapp" contact={x < 200} />}
            <span>{label}</span>
          </a>
        )})}
        {options.instagram ? <a href={options.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer" style={area(554,390,31,31)}><BrandIcon brand="instagram" /><span>Instagram</span></a> : <div className={styles.instagramBrand} style={area(554,390,31,31)} role="img" aria-label="Instagram"><BrandIcon brand="instagram" /></div>}
      </nav>
      <p className={styles.credit} dir="rtl"><CmsText settingKey="site_footer" fallback="التماس دعا سید حسن شاہ" /></p>
    </footer>
  )
}
