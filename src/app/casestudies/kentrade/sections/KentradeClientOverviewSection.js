"use client"
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { delay, motion } from "framer-motion"
import Link from 'next/link'
import KentradeClientOverview from '../../../../../public/Images/KentradeClientOverview.svg'
import Image from 'next/image'

export default function KentradeClientOverviewSection() {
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
                src={KentradeClientOverview}
                className="h-full lg:w-full"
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
            <p><span className='font-bold'>Client: </span><Link className='hover:font-medium hover:text-black' href={'https://kentrade.go.ke/'}>Kenya Trade Network Agency (KENTRADE)</Link></p>
            <p><span className='font-bold'>Mandate: </span>To facilitate cross border trade and establish, manage and implement the National Electronic Single Window System (Trade Facilitation Platform).</p>
            <p><span className='font-bold'>Contracting Agency: </span><Link className='hover:font-medium hover:text-black' href={'https://www.trademarkafrica.com/'}>Trade Mark Africa</Link></p>
            <span className='font-bold'>Services: </span>
            <ul className='list-disc list-inside'>
                <li>Single Window system Situational and Gap Analysis</li>
                <li>Business Intelligence (BI) and Integrations Layer (IL)</li>
                <li>Recommendations for Improvement</li>
            </ul>
        </motion.div>
    </div>
  )
}
