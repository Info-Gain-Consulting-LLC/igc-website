"use client"
import React from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader'

export default function ChallengesEncounteredSection() {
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
    <div className='flex flex-col py-16 px-10 lg:px-20 xl:px-40 gap-10'>
        <SectionHeader text={'Challenges Encountered'} />
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            className='grid md:grid-cols-2 gap-5 font-medium'>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                Undefined business processes
            </div>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                Limited user availability for requirements gathering, testing, and training
            </div>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                Resistance from business users to adopt the new system
            </div>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                Insufficient support from top-level leadership
            </div>
        </motion.div>
    </div>
  )
}
