"use client"
import ProjectOverviewLight from '@/app/assets/IPOA/ProjectOverviewLight'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'
import KentradeProjectOverviewLight from '@/app/assets/Kentrade/KentradeProjectOverviewLight'

export default function KentradeProjectOverviewLightSection() {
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
            <p>To address these challenges, Info Gain Consulting partnered with KenTrade to <span className='text-primary font-medium'>conduct a thorough Business Process Mapping (BPM) exercise and digital transformation initiative.</span></p>
            <p>The project <span className='text-primary font-medium'>aimed to streamline operations, integrate PGAs into the TradeNet system, and enhance service delivery across the entire trade network. </span></p>
            <p>The approach was divided into several key phases:</p>
        </motion.div>
        <div className='md:w-1/2 md:p-10'>
            <KentradeProjectOverviewLight />
        </div>
    </div>
  )
}
