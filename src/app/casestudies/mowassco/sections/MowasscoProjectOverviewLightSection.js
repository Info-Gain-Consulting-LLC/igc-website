"use client"
import ProjectOverviewLight from '@/app/assets/IPOA/ProjectOverviewLight'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'
import MowasscoProjectOverviewLight from '@/app/assets/MOWASSCO/MowasscoProjectOverviewLight'

export default function MowasscoProjectOverviewLightSection() {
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
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            className='flex flex-col gap-5 md:w-1/2'>
            <SectionHeader text={'Project Overview'} />
            <p>Info Gain Consulting was tasked with leading MOWASSCO through a <span className='text-primary font-medium'>transformational journey of Business Process Mapping (BPM) and the ERP System Upgrade,</span> with the ultimate goal of improving operational efficiency across all departments.</p>
            <p>The project approach included:</p>
            <p><span className='text-primary font-medium'>Reviewing and Documenting Core Business Processes: </span></p>
            <p>A thorough assessment of MOWASSCO’s business processes across all departments (billing, HR, procurement, finance) was conducted. This involved updating existing documentation and preparing new documentation where it was missing.</p>
        </motion.div>
        <div className='md:w-1/2 md:p-10'>
            <MowasscoProjectOverviewLight />
        </div>
    </div>
  )
}
