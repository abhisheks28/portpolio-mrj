import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { ScrollToTop } from '@/components/scroll-to-top'
import { MagicCursor } from '@/components/magic-cursor';
import { DynamicBackground } from '@/components/dynamic-background';
import './globals.css'
import { headers } from 'next/headers'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Manoj N - AI Engineer',
  description: 'AI Engineer with expertise in machine learning, NLP, and computer vision. Passionate about building impactful AI solutions.',
  keywords: ['AI', 'Machine Learning', 'Python', 'NLP', 'Portfolio'],
  authors: [{ name: 'Manoj N' }],
  openGraph: {
    title: 'Manoj N - AI Engineer',
    description: 'AI Engineer with expertise in machine learning, NLP, and computer vision.',
    type: 'website',
  },
    generator: 'v0.app'
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // read saved theme from the cookie header on the server (if user toggled previously)
  const reqHeaders = await headers();
  const cookieHeader = reqHeaders.get('cookie') ?? '';

  const themeFromCookie = (() => {
    if (!cookieHeader) return undefined;
    try {
      return Object.fromEntries(
        cookieHeader.split(';').map((c: string) => {
          const parts = c.split('=');
          const k = parts.shift()?.trim() ?? '';
          const v = parts.join('=')?.trim() ?? '';
          return [k, decodeURIComponent(v)];
        })
      )['theme'];
    } catch (e) {
      return undefined;
    }
  })();

  const htmlClass = themeFromCookie === 'dark' ? 'smooth-scroll dark' : 'smooth-scroll'

  return (
    <html lang="en" className={htmlClass}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function(){
                try {
                  function getCookie(name){
                    const m = document.cookie.match('(^|;)\\s*' + name + '=([^;]+)');
                    return m ? decodeURIComponent(m[2]) : undefined;
                  }

                  var themeCookie = getCookie('theme');
                  var lsTheme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var el = document.documentElement;

                  // Priority: cookie -> localStorage -> prefers-color-scheme
                  if (themeCookie === 'dark' || lsTheme === 'dark' || (!lsTheme && themeCookie === undefined && prefersDark)) {
                    if (!el.classList.contains('dark')) el.classList.add('dark');
                  } else {
                    if (el.classList.contains('dark')) el.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${_geist.className} ${_geistMono.className} font-sans antialiased`}>
        <MagicCursor />
        <DynamicBackground />
        {children}
        <ScrollToTop />
      </body>
    </html>
  )
}
