import React from 'react'
import HeaderSection from './sections/HeaderSection'
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import FeaturesSection from './sections/FeaturesSection';
import CallToAction from '@/app/components/CallToAction';
import ClientSection from './sections/ClientSection';
import HowItWorksSection from './sections/HowItWorksSection';
import FAQsSection from './sections/FAQsSection';
import Breadcrumb from '@/app/components/Breadcrumb';

const meta = {
    title: "Info Gain Consulting ICT Infrastructure Solutions",
    description: "Comprehensive ICT infrastructure solutions including data center setup, disaster recovery planning, and equipment installation services.",
    image: `${WEBSITE_HOST_URL}/Images/ict.png`
  }
  export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_HOST_URL}/solutions/ictinfrastructure`,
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

export default function ICTInfrastructureSolution() {
  return (
    <main className='flex flex-col'>
        <HeaderSection />
        <Breadcrumb />
        <FeaturesSection />
        <CallToAction 
          className={'bg-primary py-16 px-10 lg:px-20 mx-10 lg:mx-20'} 
          isLink={false}
          text={'Explore our comprehensive ICT Infrastructure Solutions to build robust, secure, and scalable technological foundations for your organization.'} 
          button={'Request a Consultation'} 
        />
        <ClientSection />
        <HowItWorksSection />
        <CallToAction 
          className={'bg-black py-16 px-10 lg:px-20 mx-10 lg:mx-20'}
          isLink={false}
          text={'Ready to transform your ICT infrastructure? Contact us today to discuss how our solutions can enhance your organization\'s technological capabilities and resilience.'} 
          button={'Contact Us'}
        />
        <FAQsSection />
    </main>
  )
}