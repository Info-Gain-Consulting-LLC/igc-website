"use client"
import React from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader'

export default function KentradeChallengesEncounteredSection() {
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
            ICT Infrastructure Limitations: The existing infrastructure at KenTrade lacked the scalability needed to support full integration with PGAs and handle increasing data volumes.
            </div>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
            Lack of Trust in Digital Transactions: Many users preferred manual processes due to concerns about the security and reliability of electronic payment systems.
            </div>
            <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
            Complexity of PGA Integration: Integrating all 35 PGAs into the TradeNet system proved challenging due to differences in operational structures, system requirements, and varying levels of digital maturity among the agencies.
            </div>
        </motion.div>
    </div>
  )
}
