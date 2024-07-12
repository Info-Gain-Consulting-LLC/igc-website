"use client"
import React from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader'

export default function SolutionsImplementedSection() {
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
    <div className='flex flex-col bg-primary py-16 px-10 lg:px-20 xl:px-40 gap-10'>
        <SectionHeader text={'Solutions Implemented'} className={'text-white'}/>
        <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='grid md:grid-cols-2 gap-5 font-medium'>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Digital Platform Integration:</h3>
                <p>Implemented a comprehensive digital system integrating records management, complaints handling, investigations, and legal processes.</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Document Management System:</h3>
                <p>Established a standardized system for document digitization and management to ensure accessibility and reduce misplacement risks.</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Real Time Reporting and Analytics:</h3>
                <p>Developed a business intelligence dashboard for real-time monitoring of case progress and performance metrics</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Infrastructure Upgrades:</h3>
                <p>Enhanced data security with building a Tier 3 data center and redundancy site to meet regulatory standards.</p>
            </div>
        </motion.div>
    </div>
  )
}
