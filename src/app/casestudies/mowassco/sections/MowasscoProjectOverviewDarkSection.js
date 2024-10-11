"use client"
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'
import MowasscoProjectOverviewDark from '../../../../../public/Images/MowasscoProjectOverviewDark.svg'
import Image from 'next/image'

export default function MowasscoProjectOverviewDarkSection() {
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
                src={MowasscoProjectOverviewDark}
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
            className='flex flex-col gap-5 md:w-1/2'>
            <p>Defining the ERP System Scope:</p>
            <p>Based on the documented business processes, technical specifications were developed for a fully integrated ERP system. The scope of the ERP system covered all key operational areas, ensuring that the system met current needs and was scalable for future expansion.</p>
            <p>Identifying ICT Infrastructure Improvements:</p>
            <p>Gaps were identified in server capacity, telephony, WAN, routers, switches, firewall, and cabling, with recommendations for necessary improvements. Additionally, there was a need for enhanced network security measures, improved internet bandwidth, and power backup solutions to ensure system stability and operational continuity.</p>
        </motion.div>
    </div>
  )
}
