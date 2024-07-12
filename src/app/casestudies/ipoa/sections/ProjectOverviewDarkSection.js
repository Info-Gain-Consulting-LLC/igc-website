"use client"
import ProjectOverviewDark from '@/app/assets/IPOA/ProjectOverviewDark'
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'

export default function ProjectOverviewDarkSection() {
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
            <ProjectOverviewDark />
        </div>
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            className='flex flex-col gap-5 md:w-1/2'>
            <p>The primary problems identified included:</p>
            <ul className='list-disc list-inside'>
                <li>Lack of transparency in case tracking</li>
                <li>Frequent document misplacements across departments</li>
                <li>Inefficient communication channels</li>
            </ul>
            <p>All of which contributed to prolonged case lifecycles and diminished service delivery.</p>
            <p>Info Gain considered various solutions to address these challenges. Each alternative was scrutinized based on its potential to address the root causes identified during data-driven analysis.</p>
            <p><span>&quot;Info Gain’s approach was comprehensive. They didn’t just propose a digital solution; they ensured it was tailored to our specific needs,&quot; </span>commented the <Link className='hover:text-black hover:font-medium' href={'https://www.ipoa.go.ke/'}>IPOA Board Chair.</Link></p>
        </motion.div>
    </div>
  )
}
