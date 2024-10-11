import React from 'react'
import { WEBSITE_HOST_URL } from '@/app/lib/constants'
import KentradeTheChallengeLightSection from './sections/KentradeTheChallengeLightSection';
import KentradeTheChallengeDarkSection from './sections/KentradeTheChallengeDarkSection';
import KentradeProjectOverviewLightSection from './sections/KentradeProjectOverviewLightSection';
import KentradeProjectOverviewDarkSection from './sections/KentradeProjectOverviewDarkSection';
import KentradeChallengesEncounteredSection from './sections/KentradeChallengesEncounteredSection';
import KentradeRecommendationsSection from './sections/KentradeRecommendationsSection';
import KentradeOutputLightSection from './sections/KentradeOutputLightSection';
import KentradeOutputDarkSection from './sections/KentradeOutputDarkSection';
import KentradeContactSection from './sections/KentradeContactUsSection';
import KentradeClientOverviewSection from './sections/KentradeClientOverviewSection';

const meta ={
  title: "Info Gain Consulting Kentrade Case Study",
  description: "Case Study on the Gap Analysis and Requirements for Enhancements of the Kenya National Electronic Single Window at KenTrade",
  image: `${WEBSITE_HOST_URL}/Images/kentrade.png`
}
export const metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    locale: 'en_US',
    url: `${WEBSITE_HOST_URL}/casestudies/kentrade`,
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

export default function KentradeCaseStudy() {
  return (
    <main className='flex flex-col'>
        <KentradeClientOverviewSection />
        <KentradeTheChallengeLightSection />
        <KentradeTheChallengeDarkSection />
        <KentradeProjectOverviewLightSection />
        <KentradeProjectOverviewDarkSection />
        <KentradeChallengesEncounteredSection />
        <KentradeRecommendationsSection />
        <KentradeOutputLightSection />
        <KentradeOutputDarkSection />
        <KentradeContactSection />
    </main>
  )
}
