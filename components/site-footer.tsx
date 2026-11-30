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
        .mfr{position:relative;isolation:isolate;color:#4f3016;width:100%;margin-top:-128px;padding-top:128px;font-family:Georgia,serif;}
        .mfr:before{content:"";position:absolute;inset:0;z-index:-1;pointer-events:none;background:#f2d69f url('data:image/webp;base64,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') center/100% 100% no-repeat;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 128px);mask-image:linear-gradient(to bottom,transparent 0,#000 128px);}
        @media(max-width:760px){.mfr{margin-top:-78px;padding-top:78px}.mfr:before{-webkit-mask-image:linear-gradient(to bottom,transparent,#000 78px);mask-image:linear-gradient(to bottom,transparent,#000 78px)}}

        .mfr-wrap{width:min(1180px,100%);margin:auto;padding:26px 38px 48px;}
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
        @media(max-width:760px){.mfr-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 10px}.mfr-col:nth-child(3){border-left:0}.mfr-wrap{padding:20px 24px 38px}.mfr-col{padding:0 8px}.mfr-heading{font-size:13px}.mfr-bottom{gap:12px}.mfr-form button{padding:10px 12px}}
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
