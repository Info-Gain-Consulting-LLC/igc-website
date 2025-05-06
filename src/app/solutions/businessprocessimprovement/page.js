import React from 'react'
import HeaderSection from './sections/HeaderSection'
import ApproachSection from './sections/ApproachSection'
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import MethodologySection from './sections/MethodologySection';
import ExpertiseSection from './sections/ExpertiseSection';
import CaseStudiesSection from './sections/CaseStudiesSection';
import ConsultationProcessSection from './sections/ConsultationProcessSection';
import CallToAction from '@/app/components/CallToAction';
import Breadcrumb from '@/app/components/Breadcrumb';
import TestimonialsSection from './sections/TestimonialsSection';
import FAQsSection from './sections/FAQsSection';

const meta ={
    title: "Info Gain Consulting Business Process Improvement Service",
    description: "Strategic business process optimization through expert analysis, process mapping, and performance improvement consulting.",
    image: `${WEBSITE_HOST_URL}/Images/bpi.png`
  }
  export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_HOST_URL}/solutions/businessprocessimprovementsolution`,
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

export default function BusinessProcessImprovementSolution() {
  return (
    <main className='flex flex-col'>
        <HeaderSection />
        <Breadcrumb />
        <ApproachSection />
        <MethodologySection />
        <ExpertiseSection />
        <CallToAction 
          className={'bg-primary py-16 px-10 lg:px-20 mx-10 lg:mx-20'} 
          isLink={false}
          text={'Schedule a free consultation to discuss your organization\'s business process challenges and discover how our team can help you transform your operations.'} 
          button={'Schedule Consultation'} 
        />
        <CaseStudiesSection />
        <TestimonialsSection />
        <ConsultationProcessSection />
        <CallToAction 
          className={'bg-black py-16 px-10 lg:px-20 mx-10 lg:mx-20'}
          isLink={false}
          text={'Ready to optimize your business processes? Our expert consultants are ready to help you identify inefficiencies, streamline operations, and implement transformative solutions.'} 
          button={'Contact Us'}
        />
        <FAQsSection />
    </main>
  )
}