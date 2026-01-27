import React from 'react'
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import Breadcrumb from '@/app/components/Breadcrumb';
import HeaderSection from './sections/HeaderSection';
import ContentSection from './sections/ContentSection';
import CTASection from './sections/CallToActionSection';

const meta = {
    title: "Healthcare AI Governance & Data Protection Assessment | Info Gain Consulting",
    description: "Protect patient data, meet donor requirements, and lead digital health transformation. Our 6-week assessment helps healthcare organizations establish defensible AI governance.",
    image: `${WEBSITE_HOST_URL}/Images/healthcare-ai-assessment.png`
}

export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
        title: meta.title,
        description: meta.description,
        type: 'website',
        locale: 'en_US',
        url: `${WEBSITE_HOST_URL}/resources/healthcare-ai-governance-assessment`,
        siteName: meta.title,
        images: [
            {
                url: meta.image,
            }
        ]
    },
    twitter: {
        title: meta.title,
        description: meta.description,
        images: [meta.image],
        card: 'summary_large_image',
    },
    alternates: {
        canonical: WEBSITE_HOST_URL
    }
};

export default function HealthcareAIGovernanceAssessment() {
    return (
        <main className='flex flex-col'>
            <HeaderSection />
            <Breadcrumb />
            <ContentSection />
            <CTASection />
        </main>
    )
}