"use client"
import TheChallengeLight from '@/app/assets/IPOA/TheChallengeLight'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'
import MowasscoTheChallengeLight from '../../../../../public/Images/MowasscoTheChallengeLight.svg'
import Image from 'next/image'

export default function MowasscoTheChallengeLightSection() {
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
            <p>With a <span className='text-primary font-medium'>growing population and increasing demand for efficient water management,</span><Link className='hover:text-primary hover:font-medium' href={'https://www.worldbank.org/en/home'}>MOWASSCO</Link> recognized the need to improve its business processes and modernize its ICT infrastructure.</p>
            <p>MOWASSCO faced several operational and technological challenges that created bottlenecks in service delivery:</p>
            <ul>
                <li><span className='text-primary font-medium'>Disjointed Systems:</span> MOWASSCO&apos;s ERP system was standalone, with no integration between critical modules such as billing, HR, procurement, and customer service.</li>
            </ul>
        </motion.div>
        <div className='md:w-1/2'>
            <Image
                src={MowasscoTheChallengeLight}
                className="h-full lg:w-full"
                height={360}
                width={460}
                alt="IPOA Case Study Page Svg"
                quality={100}
                />
        </div>
    </div>
  )
}
