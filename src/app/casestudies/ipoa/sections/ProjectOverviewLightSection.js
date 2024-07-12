"use client"
import ProjectOverviewLight from '@/app/assets/IPOA/ProjectOverviewLight'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'

export default function ProjectOverviewLightSection() {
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
            <p>To approach the transformation of IPOA&apos;s case management system, Info Gain began with <span className='text-primary font-medium'>primary research</span>, conducting in-depth interviews and workshops with IPOA stakeholders. </p>
            <p>These sessions provided firsthand insights into existing processes, pain points, and desired outcomes.</p>
            <p><span className='text-primary font-medium'>&quot;The interviews were eye-opening. They revealed the extent of the inefficiencies and the urgent need for change,&quot;</span> said <Link className='hover:text-primary hover:font-medium' href={'https://www.linkedin.com/in/georgeigc/'}>George, CEO of Info Gain Consulting.</Link></p>
        </motion.div>
        <div className='md:w-1/2 md:p-10'>
            <ProjectOverviewLight />
        </div>
    </div>
  )
}
