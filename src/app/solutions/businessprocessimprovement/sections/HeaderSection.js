"use client"
import Button from '@/app/components/Button'
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';
import React, { useState } from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader';
import Image from 'next/image'
import backgroundImage from '../../../../../public/Images/businessprocess.jpg'

export default function HeaderSection() {
    const [showContact, setShowContact] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleFormSubmit = () => {
        // Show the notification after form submission
        setShowContact(false);
        setShowNotification(true);
    };

    const handleCloseClick = () => {
        setShowNotification(false);
    };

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
                alt="Background Image"
                fill 
                style={{ objectFit: 'cover' }} 
                quality={100}
                className='z-0'
            />
            {/* Overlay */}
            <div className='absolute inset-0 bg-primary opacity-70 z-10'></div>
            <div className='relative z-20'>
                <SectionHeader text={'Business Process Improvement'} className={'text-white'} />
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    className='flex flex-col justify-center lg:w-3/4 gap-10 px-10 lg:px-20'
                >
                    <h4 className='text-xl font-semibold leading-relaxed'>Transform your organization through expert process optimization, workflow analysis, and performance enhancement consulting</h4>
                    
                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mt-6'>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Process Review</h5>
                            <p className='text-sm opacity-90'>Thorough assessment of existing workflows and operations</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Gap Analysis</h5>
                            <p className='text-sm opacity-90'>Identification of inefficiencies and performance bottlenecks</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Solutions Roadmap</h5>
                            <p className='text-sm opacity-90'>Strategic recommendations and implementation guidance</p>
                        </div>
                    </div>
                    
                    <Button type='SECONDARY' className={'text-black lg:w-1/3 xl:w-1/4 hover:bg-primary hover:text-white hover:border-2 hover:border-white mt-6'} name={'Schedule a Consultation'} onClick={() => setShowContact(true)} />
                </motion.div>
                {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit} />}
                {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
            </div>
        </div>
    )
}