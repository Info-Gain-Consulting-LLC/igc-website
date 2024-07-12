"use client"
import TheChallengeLight from '@/app/assets/IPOA/TheChallengeLight'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'

export default function TheChallengeLightSection() {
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
        <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            className='flex flex-col gap-5 md:w-1/2'>
            <SectionHeader text={'The Challenge'}/>
            <p><Link className='hover:text-primary hover:font-medium' href={'https://www.ipoa.go.ke/'}>The Independent Policing Oversight Authority (IPOA)</Link> plays a crucial role in <span className='text-primary font-medium'>overseeing police activities</span> and <span className='text-primary font-medium'>ensuring accountability</span> within Kenya&apos;s law enforcement agencies. </p>
            <p>As a watchdog organization, IPOA is responsible for receiving, processing, and investigating complaints against police misconduct, with the ultimate aim of promoting transparency, justice, and public confidence in the police force</p>
        </motion.div>
        <div className='md:w-1/2'>
            <TheChallengeLight/>
        </div>
    </div>
  )
}
