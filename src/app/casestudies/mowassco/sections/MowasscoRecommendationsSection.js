"use client"
import React from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader'

export default function MowasscoRecommendationsSection() {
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
                <h3 className='text-lg font-semibold'>ERP System Upgrade: </h3>
                <p>A new ERP system was scoped and sourced to integrate billing, HR, procurement, and customer service into one seamless platform. </p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Change Management:</h3>
                <p>A structured change management plan was rolled out to train staff on the new ERP system and provide post-implementation support</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>ICT Infrastructure Upgrade:</h3>
                <p>Critical infrastructure upgrades were made, including increased server capacity, improved network connectivity, and enhanced security with firewalls and disaster recovery systems.</p>
            </div>
            <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                <h3 className='text-lg font-semibold'>Business Process Mapping:</h3>
                <p>MOWASSCO’s workflows, focusing on streamlining operations, reducing manual interventions, and integrating key functions within the ERP system.</p>
            </div>
        </motion.div>
    </div>
  )
}
