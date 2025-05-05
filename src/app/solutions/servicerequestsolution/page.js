// src/app/solutions/servicerequestsolution/page.js
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import React from 'react'
import HeaderSection from './sections/HeaderSection';
import Breadcrumb from '@/app/components/Breadcrumb';
import CallToAction from '@/app/components/CallToAction';
import ScreenshotSection from './sections/ScreenshotSection';
import BenefitsSection from './sections/BenefitsSection';
import FeaturesSection from './sections/FeaturesSection';
import FAQsSection from './sections/FAQsSection';
import TestimonialSpotlight from '@/app/components/TestimonialSpotlight';
import clientsData from '@/app/data/clients'; // Import clients data

const meta ={
    title: "Info Gain Consulting Service Request Management Solution",
    description: "Welcome to our comprehensive Service Request Solution which provides a platform for employees to efficiently request services within your organization.",
    image: `${WEBSITE_HOST_URL}/Images/srms.png`
  }
  export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_HOST_URL}/solutions/servicerequestsolution`,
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

export default function ServiceRequestManagementSolution() {
  // Get clients for this specific solution
  const solutionClients = clientsData.servicerequestsolution;
  
  return (
    <main className='flex flex-col'>
        <HeaderSection />
        <Breadcrumb />
        <ScreenshotSection />
        <BenefitsSection />
        <CallToAction 
          className={'bg-primary py-16 px-10 lg:px-20 mx-10 lg:mx-20'} 
          isLink={true}
          text={'Explore Our Service Request Management Solution on Microsoft Marketplace'} 
          button={'Microsoft Marketplace'} 
          link={'https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.service_hub_solution'}
          />
        <FeaturesSection />
        {/* Add the testimonial spotlight section */}
        <TestimonialSpotlight clients={solutionClients} />
        <CallToAction 
          className={'bg-black py-16 px-10 lg:px-20 mx-10 lg:mx-20'}
          isLink={false}
          text={'If you are interested in implementing our Service Request Solution in your organization, you can contact us today for a free consultation and demo. We will help you set up the platform according to your needs and preferences and provide you with training and support along the way.'} 
          button={'Contact Us'}
        />
       <FAQsSection />
    </main>
  )
}