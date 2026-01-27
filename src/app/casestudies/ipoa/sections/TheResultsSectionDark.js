"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import CMSDashboard from '../../../../../public/Images/cms-dashboard.png'

export default function TheResultsSectionDark() {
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
    <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
        <div className='md:w-1/2'>
            <Image
                src={CMSDashboard}
                height={400}
                width={700}
                alt="Solution Page Svg"
                quality={100}
            />
        </div>
        <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='flex flex-col justify-center md:w-1/2 gap-10'>
            <div>
                <h3 className='font-semibold'>Data Security: </h3>
                <p>Strengthened data protection measures, ensuring compliance and safeguarding sensitive information.</p>
            </div>
            <div>
                <h3 className='font-semibold'>Operational Readiness: </h3>
                <p>Equipped staff with necessary skills to maximize system utilization, fostering a culture of efficiency and accountability.</p>
            </div>
        </motion.div>
    </div>
  )
}
