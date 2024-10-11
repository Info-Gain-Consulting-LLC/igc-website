"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import KentradeTheChallengeDark from '../../../../../public/Images/KentradeTheChallengeDark.svg'

export default function KentradeTheChallengeDarkSection() {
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
    <div 
        className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
        <div className='md:w-1/2'>
            <Image
                src={KentradeTheChallengeDark}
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
            className='flex flex-col md:w-1/2 gap-5'>
            <p>The main challenges KenTrade faced included:</p>
            <ul className='list-disc list-inside'>
                <li>Manual Processes: Many operations were still manual, causing delays and inefficiencies</li>
                <li>Integration Gaps: Only 5 of 35 PGAs were fully integrated into the TradeNet system.</li>
                <li>Capacity Constraints: Limited staff and infrastructure affected system performance.</li>
                <li>Reporting and Payment Issues: Difficulties in reporting and a lack of trust in electronic payments</li>
            </ul>
            <p>
            To address these issues, KenTrade required a comprehensive solution that would streamline its operations, improve integration, and enhance its ability to manage the complex trade activities.</p>
        </ motion.div>
    </div>
  )
}
