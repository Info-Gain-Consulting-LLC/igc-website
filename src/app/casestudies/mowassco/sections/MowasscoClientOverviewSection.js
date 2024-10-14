"use client"
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { delay, motion } from "framer-motion"
import Link from 'next/link'
import MowasscoClientOverview from '../../../../../public/Images/MowasscoClientOverview.svg'
import Image from 'next/image'

export default function MowasscoClientOverviewSection() {
    const sectionVariants = {
        hidden:{
            opacity: 0,
            y: '-100px',
        },
        visible:{
            opacity: 1,
            y:0,
            transition: {
                duration:1.5,
                delay: 0.2,
                when: 'beforeChildren',
                staggerChildren:0.2,
            }
        }
    }
  return (
    <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10'>
        <div className='flex flex-col h-full md:w-1/2'>
            <SectionHeader text={'Client Overview'} className={'text-white'}/>
            <Image
                src={MowasscoClientOverview}
                className="h-full lg:w-2/3"
                height={200}
                width={200}
                alt="Kentrade Case Study Page Svg"
                quality={100}
                />
        </div>
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            className='flex flex-col md:w-1/2 gap-5 md:p-10'
        >
            <p><span className='font-bold'>Client: </span><Link className='hover:font-medium hover:text-black' href={'https://www.mombasawater.co.ke/'}>Mombasa Water Supply and Sanitation Company Limited</Link></p>
            <p><span className='font-bold'>Mandate: </span>To enhance water supply and sanitation services, establish, manage, facilitating efficient resource allocation, real-time monitoring of water quality and distribution, and improved customer service delivery.</p>
            <p><span className='font-bold'>Contracting Agency: </span><Link className='hover:font-medium hover:text-black' href={'https://www.worldbank.org/en/home'}>The world Bank</Link></p>
            <span className='font-bold'>Services: </span>
            <ul className='list-disc list-inside'>
                <li>Business Process Improvement</li>
                <li>Enterprise Resource Planning (ERP)</li>
                <li>Implementation and ICT Infrastructure</li>
            </ul>
        </motion.div>
    </div>
  )
}
