import Header from '@/components/Header'
import { Source_Sans_3 } from 'next/font/google'
import './globals.css'
import Footer from '@/components/Footer'
import TitleCards from '@/components/TitleCards'
import { siteConfig } from '@/lib/site'
import { getPersonSchema, getWebsiteSchema } from '@/lib/schema'

const SourceSans3 = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700', '900'],
  variable: '--SourceSansPro-font'
})

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: siteConfig.title,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
}

export default function RootLayout({ children }) {
  const personSchema = getPersonSchema();
  const websiteSchema = getWebsiteSchema();

  return (
    <html lang="en">
      <body className={SourceSans3.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <Header />
          <main className='overflow-hidden'>{children}</main>
        <Footer />
        <TitleCards />
      </body>
    </html>
  )
}
