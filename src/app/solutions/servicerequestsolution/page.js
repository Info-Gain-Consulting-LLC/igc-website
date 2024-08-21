import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import React from 'react'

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

export default function ServiceRequestManagementSolution() {
  return (
    <div>page</div>
  )
}
