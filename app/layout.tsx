import type { Metadata, Viewport } from 'next'
import { Gulzar, Noto_Nastaliq_Urdu } from 'next/font/google'
import { WebsiteOptions } from '@/components/site-customization'
import './globals.css'

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-nastaliq',
})

const gulzar = Gulzar({
  subsets: ['arabic'],
  weight: '400',
  variable: '--font-gulzar',
})

const socialImageUrl = 'https://mashkeeza-e-roohaniat.com/mashkeeza-whatsapp-share.jpg'

export const metadata: Metadata = {
  title: 'مشکیزہ روحانیت | علم و معرفت کا روحانی مرکز',
  description:
    'مشکیزہ روحانیت — اسم اعظم، علم جفر، علم الاعداد، تعویذات، طلسمات اور ورد و وظائف کا روحانی مرکز۔',
  icons: {
    icon: [{ url: '/favicon-96.png', sizes: '96x96', type: 'image/png' }, { url: '/favicon.ico', sizes: '16x16 32x32 48x48 96x96', type: 'image/x-icon' }],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-touch-icon.png', sizes: '120x120', type: 'image/png' }],
  },
  openGraph: {
    title: 'مشکیزہ روحانیت | علم و معرفت کا روحانی مرکز',
    description:
      'اسم اعظم، علم جفر، علم الاعداد، تعویذات، طلسمات اور روحانی رہنمائی کا مرکز۔',
    url: 'https://mashkeeza-e-roohaniat.com/',
    siteName: 'مشکیزہ روحانیت',
    images: [
      {
        url: socialImageUrl,
        width: 960,
        height: 960,
        alt: 'مشکیزہ روحانیت',
      },
    ],
    locale: 'ur_PK',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'مشکیزہ روحانیت',
    description: 'علم و معرفت کا روحانی مرکز',
    images: [socialImageUrl],
  },
}

export const viewport: Viewport = {
  width: 1280,
  colorScheme: 'dark',
  themeColor: '#070a1f',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="ur"
      dir="rtl"
      className={`${nastaliq.variable} ${gulzar.variable} bg-night`}
    >
      <body className="font-urdu antialiased bg-night text-gold-light">
        <WebsiteOptions>{children}</WebsiteOptions>
      </body>
    </html>
  )
}
