'use client'

import Link from 'next/link'
import CmsText from '@/components/cms-text'

const email = 'mashkeezaeroohaniat@gmail.com'
const gmail = 'https://mail.google.com/mail/u/0/?view=cm&fs=1&to=' + encodeURIComponent(email)
const whatsapp = 'https://wa.me/393888288898'
const facebook = 'https://www.facebook.com/share/1BFMniSQRW/'
const youtube = 'https://youtube.com/@mashkeezaeroohaniat?si=1cQ8uOP8TW66wMKi'
const calculator = 'https://quran-analyzer.web.app/'
const topics = [
  ['اسم اعظم', 'ism-azam'], ['علمِ جفر', 'jafar'], ['علم الاعداد', 'adad'],
  ['علمِ نجوم', 'nujoom'], ['دست شناسی', 'dast-shanasi'], ['ورد و وظائف', 'wazaif'],
  ['تعویذات', 'taweez'], ['طلسمات', 'talismat'],
]

function Ornament() {
  return <div className="mfr-rule" aria-hidden="true"><span>❖</span></div>
}

function SocialIcon({ type }: {type: 'facebook' | 'youtube' | 'whatsapp' | 'mail'}) {
  return <svg viewBox="0 0 24 24" width="21" height="21" fill="none" aria-hidden="true">
    {type === 'facebook' && <path fill="currentColor" d="M14 22v-9h3l.5-3H14V8c0-1 .3-1.6 1.7-1.6H18v-3a18 18 0 0 0-2.8-.2c-2.9 0-4.7 1.8-4.7 4.9V10H7.4v3h3.1v9Z"/>}
    {type === 'youtube' && <><rect x="2" y="5" width="20" height="14" rx="4" fill="currentColor"/><path d="M10 8.5v7l6-3.5z" fill="#e9d3a6"/></>}
    {type === 'whatsapp' && <><path stroke="currentColor" strokeWidth="1.6" d="M12 2a9.5 9.5 0 0 0-8.2 14.3L2.3 22l5.8-1.5A9.5 9.5 0 1 0 12 2Z"/><path fill="currentColor" d="M8 6c-1 0-2 1-2 2.5 0 3.4 6 9.1 9.4 8.4 1.2-.2 2.3-1.2 2.3-2.2l-2.9-1.5-1.2 1.3a9.5 9.5 0 0 1-4-3.5l1-1.4L9 6Z"/></>}
    {type === 'mail' && <><rect x="2" y="4" width="20" height="16" rx="2" stroke="currentColor" strokeWidth="1.6"/><path d="m3 6 9 7 9-7" stroke="currentColor" strokeWidth="1.6"/></>}
  </svg>
}

export function SiteFooter() {
  return (
    <footer className="mfr" aria-label="Mashkeeza e Roohaniat footer">
      <style>{`
        .mfr{position:relative;isolation:isolate;overflow:hidden;color:#4f3016;background:#ead4a6;margin:24px auto 0;width:100%;font-family:Georgia,serif;box-shadow:inset 0 0 36px #85522040,inset 0 0 8px #85522055;}
        .mfr:before{content:"";position:absolute;inset:0;z-index:-2;pointer-events:none;background-image:url('/images/deewan/paper-surface.webp');background-repeat:no-repeat;background-size:400% 160%;background-position:27% 44%;opacity:.94;}
        .mfr:after{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at center,transparent 58%,#9b682d25 100%);box-shadow:inset 0 0 12px #82501c42;}
        .mfr-wrap{width:min(1180px,100%);margin:auto;padding:26px 26px 24px;}
        .mfr-urdu{font-family:var(--font-nastaliq),serif;line-height:2.5;}
        .mfr-brand{text-align:center;}
        .mfr-brand h2{font-size:clamp(28px,4vw,47px);font-weight:700;line-height:2.15;margin:0;}
        .mfr-brand-en{font-size:clamp(19px,2.4vw,30px);letter-spacing:.07em;font-weight:700;margin:0;}
        .mfr-tag{font-size:17px;margin:3px 0;}
        .mfr-rule{display:flex;align-items:center;gap:8px;color:#98702e;margin:17px 0;line-height:1;font-size:23px;}
        .mfr-rule:before,.mfr-rule:after{content:"";flex:1;height:1px;background:linear-gradient(90deg,transparent,#9e773b,#9e773b);}
        .mfr-rule:after{transform:scaleX(-1);}
        .mfr-news{text-align:center;}
        .mfr-news h3{font-size:clamp(21px,2.9vw,31px);font-weight:700;margin:0;}
        .mfr-news p{font-size:15px;margin:2px 0 12px;}
        .mfr-form{display:flex;max-width:570px;margin:auto;border:1px solid #926725;border-radius:8px;overflow:hidden;background:#fff2d6a6;direction:ltr;}
        .mfr-form input{flex:1;min-width:0;padding:12px 14px;background:transparent;color:#4f3016;border:0;font:inherit;}
        .mfr-form input::placeholder{color:#745d40;}
        .mfr-form button{background:#865b22;color:#fff4d8;font-weight:bold;padding:11px 20px;opacity:.85;}
        .mfr-note{font:13px/1.5 Georgia,serif;color:#66451f;margin:8px 0 0;}
        .mfr-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));direction:ltr;gap:22px;}
        .mfr-col{min-width:0;padding:0 12px;}
        .mfr-col+.mfr-col{border-left:1px solid #b68d4c50;}
        .mfr-heading{font-size:15px;line-height:1.45;letter-spacing:.045em;font-weight:700;margin:0 0 12px;}
        .mfr-heading:after{content:"";display:block;width:40px;height:2px;margin-top:6px;background:#a57932;}
        .mfr-list{list-style:none;padding:0;margin:0;}
        .mfr-list li{margin:0 0 3px;}
        .mfr a{color:inherit;text-decoration:none;}
        .mfr a:hover{text-decoration:underline;text-underline-offset:4px;color:#805315;}
        .mfr a:focus-visible{outline:2px solid #835b23;outline-offset:3px;}
        .mfr-list a{display:block;font-size:15px;line-height:1.9;}
        .mfr-list .mfr-urdu{font-size:15px;line-height:2.6;text-align:right;}
        .mfr-list .mfr-urdu:before{content:"‹";color:#9e702e;margin-left:8px;font-family:Georgia,serif;}
        .mfr-bottom{display:grid;grid-template-columns:1fr 1fr;gap:22px;direction:ltr;}
        .mfr-contact,.mfr-follow{padding:0 12px;}
        .mfr-follow{border-left:1px solid #b68d4c50;}
        .mfr-contact-links{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px;}
        .mfr-contact-links a{display:inline-flex;align-items:center;gap:6px;font-size:15px;}
        .mfr-message{border:1px solid #956d32;padding:8px 13px;border-radius:5px;font-weight:bold;font-size:13px!important;}
        .mfr-socials{display:flex;gap:12px;flex-wrap:wrap;}
        .mfr-socials a{display:grid;place-items:center;width:37px;height:37px;border:1px solid #936726;border-radius:50%;color:#67431b;background:#e6c98a60;}
        .mfr-socials a:hover{background:#d9b677;}
        .mfr-legal{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;font:12px/1.6 Georgia,serif;letter-spacing:.04em;text-align:center;}
        .mfr-copyright{font:14px/1.7 Georgia,serif;text-align:center;margin:10px 0 0;}
        .mfr-credit{text-align:center;font-size:18px;margin:3px 0 0;}
        @media(max-width:760px){.mfr-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 10px}.mfr-col:nth-child(3){border-left:0}.mfr-wrap{padding:20px 16px}.mfr-col{padding:0 8px}.mfr-heading{font-size:13px}.mfr-bottom{gap:12px}.mfr-form button{padding:10px 12px}}
        @media(max-width:380px){.mfr-bottom{grid-template-columns:1fr}.mfr-follow{border-left:0}}
      `}</style>
      <div className="mfr-wrap">
        <div className="mfr-brand">
          <h2 className="mfr-urdu" lang="ur" dir="rtl">مشکیزہ روحانیت</h2>
          <p className="mfr-brand-en" lang="en" dir="ltr">Mashkeeza e Roohaniat</p>
          <p className="mfr-urdu mfr-tag" lang="ur" dir="rtl">علم و معرفت کا روحانی مرکز</p>
        </div>
        <Ornament />
        <section className="mfr-news" aria-labelledby="mfr-news-heading">
          <h3 id="mfr-news-heading" className="mfr-urdu" lang="ur" dir="rtl">مشکیزہ روحانیت سے وابستہ رہیں</h3>
          <p className="mfr-urdu" lang="ur" dir="rtl">نئے مضامین، روحانی تحقیقات اور علمی معلومات سے باخبر رہیں۔</p>
          <div className="mfr-form">
            <input type="email" placeholder="Enter your email address" aria-label="Email address" disabled />
            <button type="button" disabled>Subscribe</button>
          </div>
          <p className="mfr-note" lang="en" dir="ltr">Newsletter coming soon — subscriptions are not yet open.</p>
        </section>
        <Ornament />
        <nav className="mfr-grid" aria-label="Footer navigation">
          <section className="mfr-col">
            <h3 className="mfr-heading">QUICK LINKS</h3>
            <ul className="mfr-list">{topics.map(([label, slug]) => <li key={slug}><a className="mfr-urdu" lang="ur" dir="rtl" href={'/#topic-' + slug}>{label}</a></li>)}</ul>
          </section>
          <section className="mfr-col">
            <h3 className="mfr-heading">SPIRITUAL TOOLS</h3>
            <ul className="mfr-list">
              <li><a className="mfr-urdu" lang="ur" dir="rtl" href={calculator} target="_blank" rel="noopener noreferrer">اسم اعظم کیلکولیٹر</a></li>
              <li><a className="mfr-urdu" lang="ur" dir="rtl" href="/#topic-nawaz">تمام روحانی فری ٹولز</a></li>
            </ul>
          </section>
          <section className="mfr-col">
            <h3 className="mfr-heading">RESEARCH &amp; KNOWLEDGE</h3>
            <ul className="mfr-list">
              <li><a className="mfr-urdu" lang="ur" dir="rtl" href="/#topic-book-published-articles">علمی و تحقیقی مضامین</a></li>
              <li><a className="mfr-urdu" lang="ur" dir="rtl" href="/#topic-jafri-hisabat">پرانے جفری حسابات</a></li>
              <li><a className="mfr-urdu" lang="ur" dir="rtl" href="/#topic-peshgoiyan">تاریخی حسابات و پیش گوئیاں</a></li>
              <li><a className="mfr-urdu" lang="ur" dir="rtl" href={'mailto:' + email + '?subject=' + encodeURIComponent('Article submission')}>اپنا مضمون ارسال کریں</a></li>
              <li><a className="mfr-urdu" lang="ur" dir="rtl" href={'mailto:' + email + '?subject=' + encodeURIComponent('Topic suggestion')}>موضوع تجویز کریں</a></li>
            </ul>
          </section>
          <section className="mfr-col">
            <h3 className="mfr-heading">SITE INFO</h3>
            <ul className="mfr-list" lang="en">
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              <li><Link href="/disclaimer">Disclaimer</Link></li>
            </ul>
          </section>
        </nav>
        <Ornament />
        <div className="mfr-bottom">
          <section className="mfr-contact">
            <h3 className="mfr-heading">WRITE TO US</h3>
            <div className="mfr-contact-links">
              <a href={'mailto:' + email} onClick={(event) => {
                const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
                if (!mobile && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) { event.preventDefault(); window.open(gmail, '_blank', 'noopener,noreferrer') }
              }}><SocialIcon type="mail" /> Email Us</a>
              <a href={whatsapp} target="_blank" rel="noopener noreferrer"><SocialIcon type="whatsapp" /> WhatsApp</a>
              <Link className="mfr-message" href="/contact">SEND MESSAGE</Link>
            </div>
          </section>
          <section className="mfr-follow">
            <h3 className="mfr-heading">FOLLOW US</h3>
            <div className="mfr-socials">
              <a href={facebook} aria-label="Facebook" title="Facebook" target="_blank" rel="noopener noreferrer"><SocialIcon type="facebook" /></a>
              <a href={youtube} aria-label="YouTube" title="YouTube" target="_blank" rel="noopener noreferrer"><SocialIcon type="youtube" /></a>
              <a href={whatsapp} aria-label="WhatsApp" title="WhatsApp" target="_blank" rel="noopener noreferrer"><SocialIcon type="whatsapp" /></a>
            </div>
          </section>
        </div>
        <Ornament />
        <div className="mfr-legal" dir="ltr" lang="en">
          <Link href="/privacy-policy">PRIVACY POLICY</Link>
          <Link href="/disclaimer">DISCLAIMER</Link>
          <Link href="/privacy-policy#cookie-information">COOKIE INFORMATION</Link>
        </div>
        <p className="mfr-copyright" dir="ltr" lang="en">© {new Date().getFullYear()} Mashkeeza e Roohaniat. All rights reserved.</p>
        <p className="mfr-credit mfr-urdu" lang="ur" dir="rtl"><CmsText settingKey="site_footer" fallback="مشکیزہ روحانیت — التماس دعا سید حسن شاہ" /></p>
      </div>
    </footer>
  )
}
