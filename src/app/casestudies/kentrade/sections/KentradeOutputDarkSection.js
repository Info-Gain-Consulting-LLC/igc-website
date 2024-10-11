"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import CMSDashboard from '../../../../../public/Images/CMSdashboard.PNG'
import OutputDark from '../../../../../public/Images/OutputDark.svg'

export default function KentradeOutputDarkSection() {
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
                <h3 className='font-semibold'>Bidding and Tender Support:</h3>
                <p>Vendors underwent rigorous evaluation of BI tools and ERP systems, ensuring their technical expertise and capacity to handle complex integrations and ICT infrastructure upgrades.</p>
            </div>
            <div>
                <h3 className='font-semibold'>Project Management and Implementation:: </h3>
                <p>The project implemented ERP and BI tools in phases, piloting with select PGAs before full rollout. The team coordinated ICT infrastructure upgrades for effective deployment.</p>
            </div>
            <div>
                <h3 className='font-semibold'>Quality Assurance and Change Management: </h3>
                <p>Testing during the transition was crucial for ensuring user satisfaction and adherence to QA standards, while a structured change management program addressed resistance and ensured smooth adoption of the new system. </p>
            </div>
        </motion.div>
    </div>
  )
}
