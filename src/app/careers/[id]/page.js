import React from 'react';
import jobs from '../../data/jobs.json';
import Image from 'next/image';
import CareersImage from '../../../../public/Images/careers.jpg'
import Breadcrumb from '@/app/components/Breadcrumb';
import SectionHeader from '@/app/components/SectionHeader';
import SolutionsContent from '@/app/components/SolutionsContent';
import { WEBSITE_HOST_URL } from '@/app/lib/constants';

export async function generateMetadata({ params }) {
    // Read route params
    const id = params.id;

    // Fetch data
    const selectedJob = jobs.find(
      (job) => job.id === parseInt(id)
    );
  
    // Check if the Job is not found
    if (!selectedJob) {
      return {
        title: 'Job Not Found',
        description: 'The requested Job does not exist.',
        openGraph: {
          title: 'Job Not Found',
          description: 'The requested Job does not exist.',
          type: 'website',
          locale: 'en_US',
          url: WEBSITE_HOST_URL,
          site_name: 'Info Gain Consulting',
          images: [
            {
              url: `${WEBSITE_HOST_URL}/igcmeta.png`,
            }
          ]
        },
        twitter: {
          title: 'Job Not Found',
          description: 'The requested Job does not exist.',
          images: `${WEBSITE_HOST_URL}/igcmeta.png`,
          card: 'summary_large_image',
        },
        alternatives: {
          canonical: WEBSITE_HOST_URL
        }
      };
    }
  
    const meta = {
      title: `Info Gain Consulting ${selectedJob.title}`,
      description: selectedJob.title + 'Role Details',
      image: `${WEBSITE_HOST_URL}/igcmeta.png`
    };
  
    return {
      title: meta.title,
      description: meta.description,
      openGraph: {
        title: meta.title,
        description: meta.description,
        type: 'website',
        locale: 'en_US',
        url: `${WEBSITE_HOST_URL}/careers/${id}`,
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
  }
export default function page({params}) {
    const id = params.id;
    const selectedJob = jobs.find(
        (job) => job.id === parseInt(id)
      );
  return (
    <main className="flex flex-col">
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
            <Breadcrumb title={selectedJob.title} />
            <SectionHeader text={selectedJob.title} />
            <div className='flex flex-col p-5  md:px-10 lg:px-20'>
              <div className='flex flex-col px-5 gap-5 text-primary font-medium'>
                <h3><span className='font-semibold text-black'>Location:</span> {selectedJob.location}</h3>
                <h3><span className='font-semibold text-black'>Application Deadline:</span> {selectedJob.applicationDeadline}</h3>
              </div>
                <SolutionsContent  sections={selectedJob.content} className={'w-full'}/>
            </div>
        </div>
    </main>
  )
}
