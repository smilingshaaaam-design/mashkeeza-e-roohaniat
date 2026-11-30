'use client'

const links = [
  {
    "t": "Mashkeeza e Roohaniat",
    "h": "/",
    "x": 31,
    "y": 15,
    "w": 38,
    "z": 15
  },
  {
    "t": "Newsletter",
    "h": "#footer-email",
    "x": 17,
    "y": 32,
    "w": 66,
    "z": 9
  },
  {
    "t": "Quick Links",
    "h": "/#home-topic-cards",
    "x": 6,
    "y": 48,
    "w": 18,
    "z": 4
  },
  {
    "t": "اسم اعظم",
    "h": "/#topic-ism-azam",
    "x": 7,
    "y": 52.7,
    "w": 18,
    "z": 2.52
  },
  {
    "t": "علم جفر",
    "h": "/#topic-jafar",
    "x": 7,
    "y": 55.220000000000006,
    "w": 18,
    "z": 2.52
  },
  {
    "t": "علم الاعداد",
    "h": "/#topic-adad",
    "x": 7,
    "y": 57.74,
    "w": 18,
    "z": 2.52
  },
  {
    "t": "علم نجوم",
    "h": "/#topic-nujoom",
    "x": 7,
    "y": 60.260000000000005,
    "w": 18,
    "z": 2.52
  },
  {
    "t": "دست شناسی",
    "h": "/#topic-dast-shanasi",
    "x": 7,
    "y": 62.78,
    "w": 18,
    "z": 2.52
  },
  {
    "t": "ورد و وظائف",
    "h": "/#topic-wazaif",
    "x": 7,
    "y": 65.3,
    "w": 18,
    "z": 2.52
  },
  {
    "t": "تعویذات و طلسمات",
    "h": "/#topic-taweez",
    "x": 7,
    "y": 67.82000000000001,
    "w": 18,
    "z": 2.52
  },
  {
    "t": "Spiritual Tools",
    "h": "/#topic-nawaz",
    "x": 29,
    "y": 48,
    "w": 18,
    "z": 4
  },
  {
    "t": "اسم اعظم کیلکولیٹر",
    "h": "https://quran-analyzer.web.app/",
    "x": 29,
    "y": 53,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "ابجد کیلکولیٹر",
    "h": "https://quran-analyzer.web.app/",
    "x": 29,
    "y": 56.08,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "علم الاعداد کیلکولیٹر",
    "h": "https://quran-analyzer.web.app/",
    "x": 29,
    "y": 59.16,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "قرآنی تجزیہ",
    "h": "https://quran-analyzer.web.app/",
    "x": 29,
    "y": 62.24,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "تمام روحانی ٹولز",
    "h": "/#topic-nawaz",
    "x": 29,
    "y": 65.32,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "Research & Knowledge",
    "h": "/#published-articles",
    "x": 52,
    "y": 48,
    "w": 18,
    "z": 4
  },
  {
    "t": "علمی و تحقیقی مضامین",
    "h": "/#published-articles",
    "x": 52,
    "y": 53,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "روحانی کتب",
    "h": "/#published-articles",
    "x": 52,
    "y": 56.08,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "اپنا مضمون ارسال کریں",
    "h": "mailto:mashkeezaeroohaniat@gmail.com?subject=Article",
    "x": 52,
    "y": 59.16,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "موضوع تجویز کریں",
    "h": "mailto:mashkeezaeroohaniat@gmail.com?subject=Topic",
    "x": 52,
    "y": 62.24,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "Site Info",
    "h": "/about",
    "x": 76,
    "y": 48,
    "w": 18,
    "z": 4
  },
  {
    "t": "About Us",
    "h": "/about",
    "x": 76,
    "y": 53,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "About the Founder",
    "h": "/about",
    "x": 76,
    "y": 56.08,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "Our Mission",
    "h": "/about",
    "x": 76,
    "y": 59.16,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "Contact Us",
    "h": "/contact",
    "x": 76,
    "y": 62.24,
    "w": 18,
    "z": 3.08
  },
  {
    "t": "Write to us",
    "h": "/contact",
    "x": 12,
    "y": 73,
    "w": 14,
    "z": 3
  },
  {
    "t": "Email Us",
    "h": "mailto:mashkeezaeroohaniat@gmail.com",
    "x": 19,
    "y": 76,
    "w": 8,
    "z": 3.5
  },
  {
    "t": "WhatsApp",
    "h": "https://wa.me/393888288898",
    "x": 19,
    "y": 80,
    "w": 9,
    "z": 4
  },
  {
    "t": "Send message",
    "h": "/contact",
    "x": 30,
    "y": 76,
    "w": 16,
    "z": 6
  },
  {
    "t": "Follow us",
    "h": "https://www.facebook.com/share/1BFMniSQRW/",
    "x": 58,
    "y": 73,
    "w": 15,
    "z": 3
  },
  {
    "t": "Privacy Policy",
    "h": "/privacy-policy",
    "x": 21,
    "y": 85.6,
    "w": 12,
    "z": 4
  },
  {
    "t": "Terms of Use",
    "h": "mailto:mashkeezaeroohaniat@gmail.com?subject=Terms%20of%20Use",
    "x": 34,
    "y": 85.6,
    "w": 10,
    "z": 4
  },
  {
    "t": "Disclaimer",
    "h": "/disclaimer",
    "x": 44.5,
    "y": 85.6,
    "w": 10,
    "z": 4
  },
  {
    "t": "Copyright",
    "h": "mailto:mashkeezaeroohaniat@gmail.com?subject=Copyright",
    "x": 55.5,
    "y": 85.6,
    "w": 10,
    "z": 4
  },
  {
    "t": "Cookie Settings",
    "h": "/privacy-policy#cookie-information",
    "x": 66,
    "y": 85.6,
    "w": 14,
    "z": 4
  },
  {
    "t": "Copyright",
    "h": "mailto:mashkeezaeroohaniat@gmail.com?subject=Copyright",
    "x": 30,
    "y": 89.8,
    "w": 41,
    "z": 3
  },
  {
    "t": "Syed Hassan Shah",
    "h": "/about",
    "x": 30,
    "y": 93,
    "w": 40,
    "z": 5
  }
]

export function SiteFooter() {
  return <footer dir="ltr" className="relative w-full">
    <img src="/images/parchment-footer.svg" width={1536} height={1024} alt="مشکیزہ روحانیت" className="block h-auto w-full" />
    {links.map(link => <a key={link.t} aria-label={link.t} title={link.t} href={link.h} className="absolute focus-visible:outline" style={{left:link.x+'%',top:link.y+'%',width:link.w+'%',height:link.z+'%'}} />)}
    <form className="absolute flex" style={{left:'28.8%',top:'41.4%',width:'42.4%',height:'5%'}} onSubmit={event => {
      event.preventDefault()
      const email = new FormData(event.currentTarget).get('email')
      window.location.href = 'mailto:mashkeezaeroohaniat@gmail.com?subject=Newsletter%20subscription&body=' + encodeURIComponent(String(email))
    }}>
      <input id="footer-email" name="email" required type="email" aria-label="Email address" className="min-w-0 flex-1 bg-transparent text-transparent focus:bg-amber-100 focus:text-black valid:bg-amber-100 valid:text-black" />
      <button aria-label="Request subscription by email" className="w-[27%] cursor-pointer" />
    </form>
    <a href="mailto:mashkeezaeroohaniat@gmail.com" title="Email Us" aria-label="Email Us" className="absolute grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{left:'17.25%',top:'77.8%',width:'2.6%',background:'white'}}><svg viewBox="0 0 24 18" className="h-[72%] w-[72%]" aria-hidden="true">
              <path fill="#4285f4" d="M0 3h4v15H1a1 1 0 0 1-1-1Z"/><path fill="#34a853" d="M20 3h4v14a1 1 0 0 1-1 1h-3Z"/>
              <path fill="#ea4335" d="M4 1l8 6 8-6v5l-8 6-8-6Z"/><path fill="#c5221f" d="M0 2a2 2 0 0 1 3-1.7L4 1v5L0 3Z"/><path fill="#fbbc04" d="M20 1l1-.7A2 2 0 0 1 24 2v1l-4 3Z"/>
            </svg></a>
    <a href="https://wa.me/393888288898" title="WhatsApp" aria-label="WhatsApp" className="absolute grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{left:'17.25%',top:'81.6%',width:'2.6%',background:'#25d366'}}><svg viewBox="0 0 24 24" className="h-[72%] w-[72%]" aria-hidden="true"><path fill="none" stroke="white" strokeWidth="1.6" d="M12 2a9.5 9.5 0 0 0-8.2 14.3L2.3 22l5.8-1.5A9.5 9.5 0 1 0 12 2Z"/><path fill="white" d="M8 6c-1 0-2 1-2 2.5 0 3.4 6 9.1 9.4 8.4 1.2-.2 2.3-1.2 2.3-2.2l-2.9-1.5-1.2 1.3a9.5 9.5 0 0 1-4-3.5l1-1.4L9 6Z"/></svg></a>
    <a href="https://www.facebook.com/share/1BFMniSQRW/" title="Facebook" aria-label="Facebook" className="absolute grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{left:'63.5%',top:'79.2%',width:'3.2%',background:'#1877f2'}}><svg viewBox="0 0 24 24" className="h-[72%] w-[72%]" aria-hidden="true"><path fill="white" d="M14 22v-9h3l.5-3H14V8c0-1 .3-1.6 1.7-1.6H18v-3a18 18 0 0 0-2.8-.2c-2.9 0-4.7 1.8-4.7 4.9V10H7.4v3h3.1v9Z"/></svg></a>
    <a href="https://youtube.com/@mashkeezaeroohaniat" title="YouTube" aria-label="YouTube" className="absolute grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{left:'68.8%',top:'79.2%',width:'3.2%',background:'#ff0000'}}><svg viewBox="0 0 24 24" className="h-[72%] w-[72%]" aria-hidden="true">
              <rect x="1" y="4" width="22" height="16" rx="5" fill="#ff0000" />
              <path d="M10 8.5v7l6-3.5z" fill="white" />
            </svg></a>
    <a href="mailto:mashkeezaeroohaniat@gmail.com?subject=Instagram" title="Ask for our Instagram profile" aria-label="Ask for our Instagram profile" className="absolute grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{left:'74%',top:'79.2%',width:'3.2%',background:'linear-gradient(35deg,#ffd600,#ff0169,#7638fa)'}}><svg viewBox="0 0 24 24" width="74%" fill="none" stroke="white" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r="1" fill="white"/></svg></a>
    <a href="https://wa.me/393888288898" title="WhatsApp" aria-label="WhatsApp" className="absolute grid aspect-square -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full" style={{left:'79.4%',top:'79.2%',width:'3.2%',background:'#25d366'}}><svg viewBox="0 0 24 24" className="h-[72%] w-[72%]" aria-hidden="true"><path fill="none" stroke="white" strokeWidth="1.6" d="M12 2a9.5 9.5 0 0 0-8.2 14.3L2.3 22l5.8-1.5A9.5 9.5 0 1 0 12 2Z"/><path fill="white" d="M8 6c-1 0-2 1-2 2.5 0 3.4 6 9.1 9.4 8.4 1.2-.2 2.3-1.2 2.3-2.2l-2.9-1.5-1.2 1.3a9.5 9.5 0 0 1-4-3.5l1-1.4L9 6Z"/></svg></a>
  </footer>
}
