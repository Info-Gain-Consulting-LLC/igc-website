"use client"
import SectionHeader from '@/app/components/SectionHeader'
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import MowasscoOutputLight from "../../../../../public/Images/MowasscoOutputLight.svg"

export default function MowasscoOutputLightSection() {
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
                src={MowasscoOutputLight}
                className="h-full lg:w-full"
                height={360}
                width={460}
                alt="IPOA Case Study Page Svg"
                quality={100}
                />
        </div>
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='flex flex-col justify-center gap-10'>
            <div>
                <h3 className='text-primary font-semibold'>Business Process Documentation:</h3>
                <p>MOWASSCO updated its core business processes across all departments, including billing, finance, HR, procurement, and technical operations, ensuring alignment with industry best practices. </p>
            </div>
            <div>
                <h3 className='text-primary font-semibold'>ERP System Scope Definition:</h3>
                <p>The ERP system incorporated smart metering, allowing for real-time meter readings, billing automation, and streamlined customer communication.</p>
                <p>Integration of modules ensuring seamless data flow between departments, eliminating inefficiencies and manual data entry errors.</p>
            </div>
        </motion.div>
    </div>
  )
}
