import Image from 'next/image';
import React from 'react';
import Breadcrumb from '../components/Breadcrumb';
import SectionHeader from '../components/SectionHeader';
import CaseStudyHero from '../../../public/Images/casestudy.jpg';
import CaseStudyCard from '../components/CaseStudyCard';
import IPOA from '../../../public/Images/ipoa.png';
import Kentrade from '../../../public/Images/kentrade.png';
import Mowassco from '../../../public/Images/mowassco.png';
import { WEBSITE_HOST_URL } from '../lib/constants';

const meta ={
    title: "Info Gain Consulting Case Studies",
    description: "Official Page for Info Gain Consulting's Case Studies",
    image: `${WEBSITE_HOST_URL}/igcmeta.png`
  }
  export const metadata = {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_HOST_URL}/casestudies`,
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

export default function CaseStudies() {
  return (
    <main className='flex flex-col'>
        <div className="relative overflow-hidden md:h-[300px]">
            <Image
                src={CaseStudyHero}
                className="w-full object-cover object-center"
                alt="Hero Section Image"
                quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacity to-transparent"></div>
            <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
                <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">Case Studies</h3>
            </div>
        </div>
        <div className='relative flex flex-col pb-10'>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
            <Breadcrumb/>
            <SectionHeader text={'Info Gain Consulting Case Studies'} />
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-10 p-5 md:px-10 lg:px-20'>
                <CaseStudyCard 
                    image={IPOA} 
                    title={"Case Management Case Study: Independent Policing Oversight Authority"} 
                    description={'Contracting agency: US State Department, Bureau of International Narcotics and Law Enforcement Affairs (INL)'}
                    link={'/casestudies/ipoa'}
                />
                <CaseStudyCard 
                    image={Kentrade} 
                    title={"Business Process Mapping (BPM) Case Study: KenTrade"} 
                    description={'Contracting agency: Trade Mark Africa'}
                    link={'/casestudies/kentrade'}
                />
                <CaseStudyCard 
                    image={Mowassco} 
                    title={"Business Process Mapping (BPM) and ERP Upgrade Case Study: Mombasa Water Supply and Sanitation Company Limited"} 
                    description={'Contracting agency: The World Bank-  Kenya Water Security and Climate Resilience Project'}
                    link={'/casestudies/mowassco'}
                />
            </div>
        </div>
    </main>
  )
}
