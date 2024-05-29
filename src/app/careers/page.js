import Image from 'next/image';
import React from 'react';
import CareersImage from '../../../public/Images/careers.jpg';
import Breadcrumb from '../components/Breadcrumb';
import SectionHeader from '../components/SectionHeader';
import jobs from '../data/jobs.json';
import Table from '../components/Table';

const { WEBSITE_HOST_URL } = require("../lib/constants");

const meta ={
    title: "Info Gain Consulting Careers",
    description: "Official Careers for Info Gain Consulting Job Opportunities",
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
      url: `${WEBSITE_HOST_URL}/careers`,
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

export default function Careers() {
  return (
    <main className='flex flex-col'>
        <div className="relative overflow-hidden md:h-[300px]">
            <Image
                src={CareersImage}
                className="w-full object-cover object-center"
                alt="Hero Section Image"
                quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacitypage to-transparent"></div>
            <div className="absolute top-5 right-0 transform -translate-y-1/2 text-primary z-10 p-4">
            <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">Careers</h3>
            </div>
        </div>
        <div className='relative flex flex-col pb-10'>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
            <Breadcrumb title={'Careers'} />
            <SectionHeader text={'Info Gain Consulting Job Opportunities'} />
            <div className='flex flex-col p-5  md:px-10 lg:px-20'>
              <Table 
                data={jobs}
                pageSize={10}
                  />
            </div>
        </div>
    </main>
  )
}
