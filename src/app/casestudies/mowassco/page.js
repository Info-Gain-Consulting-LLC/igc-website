import React from 'react'
import { WEBSITE_HOST_URL } from '@/app/lib/constants'
import MowasscoClientOverviewSection from './sections/MowasscoClientOverviewSection';
import MowasscoTheChallengeLightSection from './sections/MowasscoTheChallengeLightSection';
import MowasscoTheChallengeDarkSection from './sections/MowasscoTheChallengeDarkSection';
import MowasscoProjectOverviewLightSection from './sections/MowasscoProjectOverviewLightSection';
import MowasscoProjectOverviewDarkSection from './sections/MowasscoProjectOverviewDarkSection';
import MowasscoChallengesEncounteredSection from './sections/MowasscoChallengesEncounteredSection';
import MowasscoRecommendationsSection from './sections/MowasscoRecommendationsSection';
import MowasscoOutputLightSection from './sections/MowasscoOutputLightSection';
import MowasscoOutputDarkSection from './sections/MowasscoOutputDarkSection';
import MowasscoContactSection from './sections/MowasscoContactUsSection';

const meta ={
  title: "Info Gain Consulting MOWASSCO Case Study",
  description: "Business Process Management Re-engineering and IT Specification for Enterprise IT Systems at MOWASSCO",
  image: `${WEBSITE_HOST_URL}/Images/mowassco.png`
}
export const metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    locale: 'en_US',
    url: `${WEBSITE_HOST_URL}/casestudies/mowassco`,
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

export default function MowasscoCaseStudy() {
  return (
    <main className='flex flex-col'>
        <MowasscoClientOverviewSection />
        <MowasscoTheChallengeLightSection />
        <MowasscoTheChallengeDarkSection />
        <MowasscoProjectOverviewLightSection />
        <MowasscoProjectOverviewDarkSection />
        <MowasscoChallengesEncounteredSection />
        <MowasscoRecommendationsSection />
        <MowasscoOutputLightSection />
        <MowasscoOutputDarkSection />
        <MowasscoContactSection />
    </main>
  )
}
