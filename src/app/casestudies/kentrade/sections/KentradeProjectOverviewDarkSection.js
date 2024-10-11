"use client"
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'
import KentradeProjectOverviewDark from '../../../../../public/Images/KentradeProjectOverviewDark.svg'
import Image from 'next/image'

export default function KentradeProjectOverviewDarkSection() {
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
    <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
        <div className='md:w-1/2'>
        <Image
                src={KentradeProjectOverviewDark}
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
            className='flex flex-col gap-5 md:w-1/2'>
            <p>The primary problems identified included:</p>
            <ul className='list-disc list-inside'>
                <li>Situational Analysis: Info Gain conducted detailed questionnaires, workshops, and site surveys to understand the current operations at KenTrade and its PGAs. </li>
                <li>Gap Analysis: The current state of the system was compared to the desired state, identifying key gaps in system performance, integration needs, and ICT capacity.</li>
                <li>Scope of Preferred Systems: A detailed scope for system improvements was developed, focusing on ERP and Business Intelligence (BI) tools, integration layers, and ICT infrastructure enhancements to handle the increased trade volume and the complex nature of international logistics.</li>
            </ul>
        </motion.div>
    </div>
  )
}
