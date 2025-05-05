// src/app/solutions/clearingandforwardingsolution/page.js
import React from 'react'
import HeaderSection from './sections/HeaderSection'
import ScreenshotSection from './sections/ScreenshotSection'
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import FeaturesSection from './sections/FeaturesSection';
import CallToAction from '@/app/components/CallToAction';
import ClientSection from './sections/ClientSection';
import HowItWorksSection from './sections/HowItWorksSection';
import FAQsSection from './sections/FAQsSection';
import Breadcrumb from '@/app/components/Breadcrumb';
import TestimonialSpotlight from '@/app/components/TestimonialSpotlight';
import clientsData from '@/app/data/clients'; // Import clients data

const meta ={
    title: "Info Gain Consulting Clearing and Forwarding Management Solution",
    description: "Welcome to our comprehensive Clearing and Forwarding Management Solution, designed to streamline the handling of Clearing and Forwarding matters within your organization or institution.",
    image: `${WEBSITE_HOST_URL}/Images/cfms.png`
  }
  export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_HOST_URL}/solutions/clearingandforwardingmanagementsolution`,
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

export default function ClearingAndForwardingManagementSolution() {
  // Get clients for this specific solution
  const solutionClients = clientsData.clearingandforwardingsolution;
  
  return (
    <main className='flex flex-col'>
        <HeaderSection />
        <Breadcrumb />
        <FeaturesSection />
        <CallToAction 
          className={'bg-primary py-16 px-10 lg:px-20 mx-10 lg:mx-20'} 
          isLink={true}
          text={'Explore Our Clearing and Forwarding Management Solution on Microsoft Marketplace'} 
          button={'Microsoft Marketplace'} 
          link={'https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.clearingandforwardingmanagementsolution'}
          />
        <ClientSection />
        <HowItWorksSection />
        {/* Add the testimonial spotlight section */}
        {/* <TestimonialSpotlight clients={solutionClients} /> */}
        <CallToAction 
          className={'bg-black py-16 px-10 lg:px-20 mx-10 lg:mx-20'}
          isLink={false}
          text={'If you are interested in learning more about our Clearing and Forwarding Management Solution or want to request a demo, please contact us today. We would love to hear from you and show you how our solution can optimize and automate the workflows of your firm and departments.'} 
          button={'Contact Us'}
        />
        <FAQsSection />
    </main>
  )
}