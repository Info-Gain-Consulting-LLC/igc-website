"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import OutputDark from '../../../../../public/Images/OutputDark.svg'

export default function MowasscoOutputDarkSection() {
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
                src={OutputDark}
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
            className='flex flex-col justify-center md:w-1/2 gap-10'>
            <div>
                <h3 className='font-semibold'> ICT Infrastructure Improvements:</h3>
                <p> Implementation of server upgrades, network enhancements, cybersecurity measures, and power backup solutions to ensure scalability, performance, and secure data management, while also implementing firewalls and UPS systems. </p>
            </div>
            <div>
                <h3 className='font-semibold'>Training and Capacity Building:</h3>
                <p>The new ERP system underwent structured training programs for staff, technical training for IT personnel, and ongoing post-implementation support to ensure smooth transition and user adoption.</p>
            </div>
            <div>
                <h3 className='font-semibold'>Change Management:</h3>
                <p>The strategy involved a comprehensive change management approach, stakeholder engagement, and the development of feedback loops to facilitate the smooth transition from manual to automated workflows.</p>
            </div>
        </motion.div>
    </div>
  )
}
