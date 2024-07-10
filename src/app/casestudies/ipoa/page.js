import React from 'react'
import ClientOverviewSection from './sections/ClientOverviewSection'
import TheChallengeLightSection from './sections/TheChallengeLightSection'
import TheChallengeDarkSection from './sections/TheChallengeDarkSection'
import ProjectOverviewLightSection from './sections/ProjectOverviewLightSection'
import ProjectOverviewDarkSection from './sections/ProjectOverviewDarkSection'
import ChallengesEncounteredSection from './sections/ChallengesEncounteredSection'
import SolutionsImplementedSection from './sections/SolutionsImplementedSection'
import TheResultsSection from './sections/TheResultsSection'
import TheResultsSectionDark from './sections/TheResultsSectionDark'
import ContactSection from './sections/ContactSection'
import IPOA from '../../../../public/Images/ipoa.png'
import { WEBSITE_HOST_URL } from '@/app/lib/constants'

const meta ={
  title: "Info Gain Consulting IPOA Case Study",
  description: "Case Study on Independent Policing and Oversight Authority's Case Management System",
  image: IPOA
}
export const metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    locale: 'en_US',
    url: `${WEBSITE_HOST_URL}/casestudies/ipoa`,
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

export default function IPOACaseStudy() {
  return (
    <main className='flex flex-col'>
        <ClientOverviewSection />
        <TheChallengeLightSection />
        <TheChallengeDarkSection />
        <ProjectOverviewLightSection />
        <ProjectOverviewDarkSection />
        <ChallengesEncounteredSection />
        <SolutionsImplementedSection />
        <TheResultsSection />
        <TheResultsSectionDark />
        <ContactSection />
    </main>
  )
}
