"use client"
import Button from '@/app/components/Button'
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';
import React, { useState } from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader';
import Image from 'next/image'
import backgroundImage from '../../../../../public/Images/ict-infrastructure.jpg'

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
                alt="ICT Infrastructure Background"
                fill 
                style={{ objectFit: 'cover' }} 
                quality={100}
                className='z-0'
            />
            {/* Overlay */}
            <div className='absolute inset-0 bg-primary opacity-70 z-10'></div>
            <div className='relative z-20'>
                <SectionHeader text={'ICT Infrastructure Solutions'} className={'text-white'} />
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    className='flex flex-col justify-center lg:w-3/4 gap-10 px-10 lg:px-20'
                >
                    <h4 className='text-xl font-semibold'>Comprehensive IT infrastructure solutions including data center setup, disaster recovery planning, and equipment installation to ensure your organization&apos;s technological resilience.</h4>
                    
                    <div className='grid grid-cols-1 sm:grid-cols-3 gap-6 text-center mt-6'>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Data Centers</h5>
                            <p className='text-sm opacity-90'>Robust data center design, implementation and management</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Disaster Recovery</h5>
                            <p className='text-sm opacity-90'>Comprehensive backup and recovery solutions for business continuity</p>
                        </div>
                        <div className='bg-white/20 backdrop-blur-sm rounded-lg p-4 shadow-lg'>
                            <h5 className='font-bold text-lg mb-2'>Equipment Installation</h5>
                            <p className='text-sm opacity-90'>Expert setup and configuration of servers, networks, and security systems</p>
                        </div>
                    </div>
                    
                    <Button type='SECONDARY' className={'text-black lg:w-1/3 xl:w-1/4 hover:bg-primary hover:text-white hover:border-2 hover:border-white mt-6'} name={'Request a Consultation'} onClick={() => setShowContact(true)} />
                </motion.div>
                {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit} />}
                {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
            </div>
        </div>
    )
}