"use client"
import SectionHeader from '@/app/components/SectionHeader'
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import SolutionSVG from '../../../../../public/Images/solution.svg'
import Link from 'next/link'

export default function ContactSection() {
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
        <div className='md:w-1/2'>
            <SectionHeader text={'Get Involved'} />
            <Image
                src={SolutionSVG}
                className="h-[90%] w-full mt-5"
                height={360}
                width={460}
                alt="Solution Page Svg"
                quality={100}
            />
        </div>
        <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='flex flex-col justify-center md:w-1/2 gap-10'>
            <p>To receive a free white paper on Case Management Systems and learn how Info Gain can help transform your organization&apos;s operations, click on the link below <a className='text-primary font-semibold hover:text-black' href="#">Case Management System White Paper</a> or contact us at <span className='text-primary font-semibold hover:text-black'>enquiries@infogainconsulting.com</span></p>
            <p>Transform your case management process today with Info Gain Consulting</p>
            <p>Take a look at our <Link className='text-primary font-semibold hover:text-black' href={'/solutions/1'}>Case Management Solution</Link></p>
        </motion.div>
    </div>
  )
}
