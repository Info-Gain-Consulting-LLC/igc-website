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
                alt="Healthcare AI Governance Background"
                fill
                style={{ objectFit: 'cover' }}
                quality={100}
                className='z-0'
            />
            {/* Overlay */}
            <div className='absolute inset-0 bg-primary opacity-80 z-10'></div>
            <div className='relative z-20'>
                <SectionHeader text={'Healthcare AI Governance & Data Protection Assessment'} className={'text-white'} />
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    className='flex flex-col justify-center lg:w-3/4 gap-6 px-10 lg:px-20'
                >
                    <p className='text-lg md:text-xl text-primary-light font-medium uppercase tracking-wide'>
                        Protect Patient Data. Meet Donor Requirements. Lead Digital Health Transformation.
                    </p>
                    <h4 className='text-lg md:text-xl font-normal leading-relaxed opacity-95'>
                        AI is already being used across healthcare, often invisibly, informally, and without governance. We help healthcare organizations understand where AI is being used, where patient data is exposed, and how to establish defensible AI governance before it becomes a regulatory, donor, or reputational issue.
                    </h4>

                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mt-4'>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>6-Week Programme</h5>
                            <p className='text-sm opacity-90'>Structured assessment with clear deliverables</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Kenya DPA Compliance</h5>
                            <p className='text-sm opacity-90'>Aligned with Data Protection Act requirements</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Donor Ready</h5>
                            <p className='text-sm opacity-90'>Meet international donor data protection standards</p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}