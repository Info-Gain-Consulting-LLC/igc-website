"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import TheChallengeDark from '../../../../../public/Images/thechallengedark.svg'
import Link from 'next/link'

export default function TheChallengeDarkSection() {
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
                src={TheChallengeDark}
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
            <p>However, the organization&apos;s manual case management system posed significant challenges, impeding its ability to effectively carry out its mandate.</p>
            <p>Faced with issues such as :</p>
            <ul className='list-disc list-inside'>
                <li>Document misplacement</li>
                <li>Cumbersome reporting processes</li>
                <li>Inefficient communication channels</li>
            </ul>
            <p>IPOA needed a comprehensive digital solution to enhance its operational efficiency and transparency.</p>
            <p>This case study explores how <Link className='hover:text-black hover:font-medium' href={'https://infogainconsulting.com/'}>Info Gain</Link> partnered with <Link className='hover:text-black hover:font-medium' href={'https://www.ipoa.go.ke/'}>IPOA</Link> to transform its case management system, leading to <span>remarkable improvements</span> in service delivery and oversight capabilities.</p>
        </ motion.div>
    </div>
  )
}
