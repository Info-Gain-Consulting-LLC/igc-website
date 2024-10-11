"use client"
import React from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader'

export default function MowasscoChallengesEncounteredSection() {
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
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20 group'>
                <span className='group-hover:text-white'>Legacy Systems and Manual Processes:</span> The reliance on outdated systems and manual workflows created resistance to change among staff.
            </div>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20 group'>
                <span className='group-hover:text-white'>Infrastructure Weaknesses:</span> MOWASSCO’s outdated servers and lack of power backup systems posed risks to data security and operational continuity.
            </div>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20 group'>
                <span className='group-hover:text-white'>ICT Capacity Gaps:</span> The limited number of IT staff, combined with outdated hardware and network issues, presented obstacles to maintaining and upgrading the system.
            </div>
        </motion.div>
    </div>
  )
}
