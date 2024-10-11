"use client"
import TheChallengeLight from '@/app/assets/IPOA/TheChallengeLight'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Link from 'next/link'
import KentradeTheChallengeLight from '../../../../../public/Images/KentradeTheChallengeLight.svg'
import Image from 'next/image'

export default function KentradeTheChallengeLightSection() {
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
            <p><Link className='hover:text-primary hover:font-medium' href={'https://kentrade.go.ke/'}>KenTrade</Link> is a vital organization responsible for <span className='text-primary font-medium'>managing the Kenya TradeNet System, a Single Window platform designed to streamline and simplify trade processes.     </span></p>
            <p>By providing a centralized platform for trade documentation and integration with Partner Government Agencies (PGAs), <span className='text-primary font-medium'>KenTrade plays a key role in facilitating cross-border trade in Kenya.</span></p>
            <p>The organization faced significant challenges that hindered KenTrade&apos;s ability to achieve its goal of seamless, efficient, and transparent trade facilitation.</p>
        </motion.div>
        <div className='md:w-1/2'>
            <Image
                src={KentradeTheChallengeLight}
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
