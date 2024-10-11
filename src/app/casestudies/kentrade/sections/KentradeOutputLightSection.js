"use client"
import SectionHeader from '@/app/components/SectionHeader'
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import KentradeOutputLight from "../../../../../public/Images/KentradeOutputLight.svg"

export default function KentradeOutputLightSection() {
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
    <div className='flex flex-col md:flex-row py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
        <div className='md: w-1/2'>
            <SectionHeader text={'The Results'} />
            <Image
                src={KentradeOutputLight}
                className="h-full lg:w-full"
                height={360}
                width={460}
                alt="IPOA Case Study Page Svg"
                quality={100}
                />
        </div>
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='flex flex-col justify-center gap-10'>
            <div>
                <h3 className='text-primary font-semibold'>Situational and Gap Analysis:</h3>
                <p>Detailed Situational Report: This outlined the current processes, system limitations, and organizational constraints at KenTrade and the PGAs.</p>
                <p>Gap Analysis Report: Comparison between  system as is and to be, providing a roadmap for system integration, ERP deployment, and BI tool adoption.</p>
            </div>
            <div>
                <h3 className='text-primary font-semibold'> ICT Infrastructure Enhancements:</h3>
                <p>The Kenya TradeNet System underwent upgrades to enhance its integration layer, incorporating BI tools for real-time data analysis and improved interoperability. </p>
            </div>
        </motion.div>
    </div>
  )
}
