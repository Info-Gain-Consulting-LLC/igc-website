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
