"use client"
import SectionHeader from '@/app/components/SectionHeader'
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import CMSCaseIntake from '../../../../../public/Images/cms-case-intake.png'

export default function TheResultsSection() {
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
        <div className='md: w-1/2'>
            <SectionHeader text={'The Results'} />
            <Image
                src={CMSCaseIntake}
                height={400}
                width={700}
                alt="CMS Case Intake Screenshot"
                quality={100}
            />
        </div>
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='flex flex-col justify-center gap-10'>
            <div>
                <h3 className='text-primary font-semibold'>Efficiency Gains:</h3>
                <p>Reduced average case processing times from 3 months to 21 days, enhancing operational efficiency.</p>
            </div>
            <div>
                <h3 className='text-primary font-semibold'>Improved Document Management:</h3>
                <p>Virtually eliminated file misplacement issues, improving transparency and accountability.</p>
            </div>
            <div>
                <h3 className='text-primary font-semibold'>Enhanced Decision-Making:</h3>
                <p>Empowered stakeholders with real-time insights for informed decision-making and resource allocation.</p>
            </div>
        </motion.div>
    </div>
  )
}
