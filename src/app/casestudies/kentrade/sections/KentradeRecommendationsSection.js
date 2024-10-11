"use client"
import React from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader'

export default function KentradeRecommendationsSection() {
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
        <SectionHeader text={'Recommendations'} className={'text-white'}/>
        <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='grid md:grid-cols-2 gap-5 font-medium'>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>PGA Integration:</h3>
                <p>Fully integrate all PGAs into the TradeNet system to eliminate bottlenecks and enhance inter-agency collaboration.</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Automate Manual Processes:</h3>
                <p>Prioritize automating manual processes to reduce errors, speed up workflows, and improve service delivery</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Capacity Building:</h3>
                <p>Provide targeted training to KENTrade staff and PGAs to boost technical skills and improve system management.</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Enhanced Reporting & Payments:</h3>
                <p>Implement robust reporting and secure e-payment systems to increase transparency and streamline trade processes.</p>
            </div>
        </motion.div>
    </div>
  )
}
