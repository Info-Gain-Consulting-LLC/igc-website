"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import MowasscoTheChallengeDark from '../../../../../public/Images/MowasscoTheChallengeDark.svg'

export default function MowasscoTheChallengeDarkSection() {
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
                src={MowasscoTheChallengeDark}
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
            <p>The main challenges MOWASSCO faced included:</p>
            <ul className='list-disc list-inside'>
                <li>Manual Processes: Key business functions, including meter reading, billing, and data entry, were performed manually, resulting in errors and delays.</li>
                <li>Limited ICT Infrastructure: MOWASSCO’s ICT infrastructure was outdated, with insufficient server capacity, unreliable internet connectivity, and no firewall or disaster recovery systems, leaving the organization vulnerable to data loss and operational failures.</li>
                <li>Inadequate Power Backup: The lack of robust power backup systems meant the infrastructure was at risk during frequent power outages, increasing the likelihood of data loss and system downtimes.</li>
            </ul>
        </ motion.div>
    </div>
  )
}
