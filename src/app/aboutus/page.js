import React from 'react'
import Team from '../../../public/Images/team2.jpg'
import Image from 'next/image'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeader from '../components/SectionHeader'
import TeamCard from '../components/TeamCard'
import Shadrack from '../../../public/Images/shadrack.jpg'
import Noel from '../../../public/Images/noel.jpg'
import Flocy from '../../../public/Images/flocy.jpg'
import Winnie from '../../../public/Images/winnie.jpg'
import JamesK from '../../../public/Images/jamesk.jpg'
import JamesM from '../../../public/Images/jamesm.jpg'
import About from '../assets/About'

export default function AboutUs() {
  return (
    <main className='flex flex-col'>
      <div className="relative overflow-hidden md:h-[500px]">
        <Image
            src={Team}
            className="hidden lg:block w-full object-cover object-center"
            fill
            alt="Hero Section Image"
            quality={100}
        />
        <Image
            src={Team}
            className="lg:hidden w-full object-cover object-center"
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
        <div className='flex flex-col md:flex-row p-5 md:px-10 lg:px-20 z-10'>
          <p className='font-medium md:w-2/3'>
            Info Gain Consulting (IGC) is a Capability Maturity Model Integration (CMMI) Level 3-appraised, 8(a) certified Small Business headquartered in the Washington, DC area. We have operations in Kenya since 2016. IGC is a leading Technology Consulting and Program Management company specializing in solving business problems using technology. We are committed to delivering innovative solutions that drive the success of our clients. Our team values creativity, collaboration, and continuous learning.
          </p>
          <div className='w-1/3'>
            <About />
          </div>
        </div>
        <SectionHeader text={'The Team'} />
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 p-5  md:px-10 lg:px-20 z-10'>
          <TeamCard image={Shadrack} name={'Shadrack Kioko'} jobTitle={'Country Manager'}/>
          <TeamCard image={JamesK} name={'James Kuria'} jobTitle={'Project Coordinator'}/>
          <TeamCard image={Noel} name={'Noel Kipyegon'} jobTitle={'Functional and Technical Consultant'}/>
          <TeamCard image={Winnie} name={'Winnie Kinuthia'} jobTitle={'Technical Consultant'}/>
          <TeamCard image={Flocy} name={'Flocy Misik'} jobTitle={'Technical Consultant'}/>
          <TeamCard image={JamesM} name={'James Mbugua'} jobTitle={'Software Developer and Designer'}/>
        </div>
      </div>
    </main>
  )
}
