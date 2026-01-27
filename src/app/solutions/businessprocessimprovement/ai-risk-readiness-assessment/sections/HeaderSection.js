"use client"
import React from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader';
import Image from 'next/image'
import backgroundImage from '../../../../../../public/Images/businessprocess.jpg'

export default function HeaderSection() {
    const sectionVariants = {
        hidden: {
            opacity: 0,
            y: '-100px',
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 1.5,
                delay: 0.2,
                when: 'beforeChildren',
                staggerChildren: 0.2,
            }
        }
    };

    return (
        <div className='relative flex flex-col text-white text-center md:text-left py-16 gap-10'>
            {/* Background Image */}
            <Image
                src={backgroundImage}
                alt="AI Risk Assessment Background"
                fill
                style={{ objectFit: 'cover' }}
                quality={100}
                className='z-0'
            />
            {/* Overlay */}
            <div className='absolute inset-0 bg-primary opacity-70 z-10'></div>
            <div className='relative z-20'>
                <SectionHeader text={'AI Risk & Readiness Assessment'} className={'text-white'} />
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    className='flex flex-col justify-center lg:w-3/4 gap-10 px-10 lg:px-20'
                >
                    <h4 className='text-xl font-semibold leading-relaxed'>
                        Comprehensive AI governance assessment for executive teams navigating the complexities of AI adoption and risk management
                    </h4>

                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mt-2'>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Risk Assessment</h5>
                            <p className='text-sm opacity-90'>Identify AI usage, governance gaps, and compliance exposure</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Readiness Evaluation</h5>
                            <p className='text-sm opacity-90'>Assess organizational preparedness for responsible AI adoption</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Action Roadmap</h5>
                            <p className='text-sm opacity-90'>Strategic recommendations to reduce risk and capture value</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}