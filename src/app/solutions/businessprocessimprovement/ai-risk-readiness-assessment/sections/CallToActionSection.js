"use client"
import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Phone } from 'lucide-react';
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';
import Link from 'next/link';
import Image from 'next/image';
import backgroundImage from '../../../../../../public/Images/servicerequest.jpg';

export default function CTASection() {
    const [showContact, setShowContact] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleFormSubmit = () => {
        setShowContact(false);
        setShowNotification(true);
    };

    const handleCloseClick = () => {
        setShowNotification(false);
    };

    const sectionVariants = {
        hidden: {
            opacity: 0,
            y: 50,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.8,
                ease: "easeOut"
            }
        }
    };

    return (
        <motion.section
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative overflow-hidden"
        >
            {/* Background Image */}
            <Image
                src={backgroundImage}
                alt="CTA Background"
                fill
                style={{ objectFit: 'cover' }}
                quality={100}
                className='z-0'
            />

            {/* Overlay */}
            <div className='absolute inset-0 bg-primary opacity-80 z-10'></div>

            {/* Content */}
            <div className="relative z-20 py-16 px-6 md:px-10 lg:px-20">
                <div className="max-w-6xl mx-auto">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="text-center lg:text-left lg:flex-1"
                        >
                            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3 leading-tight">
                                Start with a <span className="text-white/90">Free 30 min</span> AI Assessment Call
                            </h2>
                            <p className="text-white/90 text-lg md:text-xl">
                                Get expert guidance on your AI risk posture
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            viewport={{ once: true }}
                            className="flex flex-col sm:flex-row items-center gap-5 lg:gap-6 lg:flex-shrink-0"
                        >
                            <Link
                                href="tel:+254741082057"
                                className="flex items-center gap-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 text-lg whitespace-nowrap shadow-lg hover:shadow-xl"
                            >
                                <Phone className="h-5 w-5" />
                                +254-741-082057
                            </Link>
                            <button
                                onClick={() => setShowContact(true)}
                                className="bg-white text-primary font-semibold py-4 px-10 rounded-full hover:bg-gray-100 hover:shadow-xl transition-all duration-300 text-lg whitespace-nowrap shadow-lg"
                            >
                                Connect With Us
                            </button>
                        </motion.div>
                    </div>
                </div>
            </div>

            {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit} />}
            {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
        </motion.section>
    );
}