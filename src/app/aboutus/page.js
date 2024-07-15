import React from 'react'
import Team from '../../../public/Images/team2.jpg'
import Image from 'next/image'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeader from '../components/SectionHeader'

export default function AboutUs() {
  return (
    <main className='flex flex-col'>
      <div className="relative overflow-hidden md:h-[500px]">
        <Image
            src={Team}
            className="w-full object-cover object-center"
            alt="Hero Section Image"
            quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacitypage to-transparent"></div>
        <div className="absolute top-5 right-0 transform -translate-y-1/2 text-primary z-10 p-4">
        <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">About Us</h3>
        </div>
      </div>
      <div className='relative flex flex-col pb-10'>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
        <Breadcrumb/>
        <SectionHeader text={'Who we are'} />
        <div className='flex flex-col p-5  md:px-10 lg:px-20'>
        </div>
      </div>
    </main>
  )
}
