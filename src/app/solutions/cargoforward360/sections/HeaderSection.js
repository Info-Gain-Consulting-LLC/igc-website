"use client"
import Button from '@/app/components/Button'
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';
import React, { useState } from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader';
import Image from 'next/image'
import Link from 'next/link'
import backgroundImage from '../../../../../public/Images/clearingandforwarding.jpg'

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
                <SectionHeader text={'CargoForward360 Solution'} className={'text-white'} />
                <motion.div
                    variants={sectionVariants}
                    initial="hidden"
                    whileInView="visible"
                    className='flex flex-col justify-center lg:w-3/4 gap-10 px-10 lg:px-20'
                >
                    <h4 className='text-xl font-semibold'>Welcome to our cutting-edge CargoForward360 Solution, a powerful platform designed to streamline cargo handling processes and enhance operational efficiency</h4>
                    
                    {/* Button Container */}
                    <div className='flex flex-col sm:flex-row gap-4 items-center md:items-start'>
                        <Button 
                            type='SECONDARY' 
                            className={'text-black lg:w-auto px-8 hover:bg-primary hover:text-white hover:border-2 hover:border-white'} 
                            name={'Request a Demo'} 
                            onClick={() => setShowContact(true)} 
                        />
                        <Link 
                            href="https://consignment.igc.co.ke/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className='bg-white border md:text-lg text-black px-8 py-2 rounded-full font-semibold text-center transition-all duration-300 hover:bg-primary hover:text-white hover:border-2 hover:border-white lg:w-auto'
                        >
                            Start Trial
                        </Link>
                    </div>
                </motion.div>
                {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit} />}
                {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
            </div>
        </div>
    )
}