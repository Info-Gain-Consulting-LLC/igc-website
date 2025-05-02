import { Montserrat } from 'next/font/google'
import { GoogleAnalytics } from '@next/third-parties/google'
import "./globals.css";

//Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { WEBSITE_HOST_URL } from './lib/constants';

const montserrat = Montserrat({ subsets: ['latin'] })

const meta = {
  title: "Info Gain Consulting",
  description: "Official Site for Info Gain Consulting KE Solutions",
  image: `${WEBSITE_HOST_URL}/igcmeta.png`
}

export const metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    locale: 'en_US',
    url: WEBSITE_HOST_URL,
    site_name: meta.title,
    images: [
      {
        url: meta.image,
      }
    ]
  },
  twitter: {
    title: meta.title,
    description: meta.description,
    images: meta.image,
    card: 'summary_large_image',
  },
  alternatives: {
    canonical: WEBSITE_HOST_URL
  }

};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <GoogleAnalytics gtmId="AW-1020992012" />
      </head>
      <body className={montserrat.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
