import React from 'react'
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import Breadcrumb from '@/app/components/Breadcrumb';
import ContentSection from './sections/ContentSection';
import CTASection from './sections/CallToActionSection';
import HeaderSection from './sections/HeaderSection';

const meta = {
    title: "AI Risk & Readiness Assessment for Leadership Teams | Info Gain Consulting",
    description: "Evaluate your organization's AI readiness with our comprehensive assessment framework. Learn to identify risks, build governance strategies, and prepare your leadership team for successful AI implementation.",
    image: `${WEBSITE_HOST_URL}/Images/ai-assessment.png`
}

export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
        title: meta.title,
        description: meta.description,
        type: 'website',
        locale: 'en_US',
        url: `${WEBSITE_HOST_URL}/resources/ai-risk-readiness-assessment`,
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

export default function AIRiskReadinessAssessment() {
    return (
        <main className='flex flex-col'>
            <HeaderSection />
            <Breadcrumb />
            <ContentSection />
            <CTASection />
        </main>
    )
}