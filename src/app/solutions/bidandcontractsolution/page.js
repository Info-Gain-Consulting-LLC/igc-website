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

const meta ={
    title: "Info Gain Consulting Bid and Contract Management Solution",
    description: "Welcome to Info Gain Consulting's revolutionary Bid and Contract Management solution, your ultimate tool for streamlining procurement processes.",
    image: `${WEBSITE_HOST_URL}/Images/bcms.png`
  }
  export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_HOST_URL}/solutions/bidandcontractsolution`,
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

export default function BidAndContractSolution() {
  return (
    <main className='flex flex-col'>
        <HeaderSection />
        <Breadcrumb />
        <ScreenshotSection />
        <FeaturesSection />
        <CallToAction 
          className={'bg-primary py-16 px-10 lg:px-20 mx-10 lg:mx-20'} 
          isLink={true}
          text={'Explore Our Bid and Contract Management Solution on Microsoft Marketplace'} 
          button={'Microsoft Marketplace'} 
          link={'https://appsource.microsoft.com/en-us/product/dynamics-365/infogainconsulting1579888783808.bidandcontractmanagementsolution'}
          />
        <ClientSection />
        <HowItWorksSection />
        <CallToAction 
          className={'bg-black py-16 px-10 lg:px-20 mx-10 lg:mx-20'}
          isLink={false}
          text={'If you are interested in learning more about our Bid and Contract Management Solution or want to request a demo, please contact us today. We would love to hear from you and show you how our solution can optimize and automate your procurement processes.'} 
          button={'Contact Us'}
        />
        <FAQsSection />
    </main>
  )
}