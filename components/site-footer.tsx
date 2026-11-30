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
    <footer className="mfr-shell" aria-label="Mashkeeza e Roohaniat footer">
      <style>{`
        .mfr-shell{position:relative;isolation:isolate;overflow:hidden;width:100%;margin-top:24px;}
        .mfr-scene{position:relative;height:clamp(288px,32vw,420px);background:url('/images/footer-city.png') center bottom/cover no-repeat;}
        .mfr-scene:before{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,var(--night,#070a1f),transparent 30%);pointer-events:none;}
        .mfr{position:relative;isolation:isolate;color:#4f3016;width:100%;margin-top:-76px;padding-top:76px;font-family:Georgia,serif;}
        .mfr:before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:#ead4a6 url('data:image/webp;base64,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') center/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 76px);mask-image:linear-gradient(to bottom,transparent 0,#000 76px);}
        @media(max-width:760px){.mfr{margin-top:-48px;padding-top:48px}.mfr:before{-webkit-mask-image:linear-gradient(to bottom,transparent,#000 48px);mask-image:linear-gradient(to bottom,transparent,#000 48px)}}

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
      <div className="mfr-scene" aria-hidden="true" />
      <div className="mfr">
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
      </div>
    </footer>
  )
}
