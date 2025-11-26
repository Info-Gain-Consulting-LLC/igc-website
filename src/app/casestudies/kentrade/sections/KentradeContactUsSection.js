"use client"
import SectionHeader from '@/app/components/SectionHeader'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from "framer-motion"
import SolutionSVG from '../../../../../public/Images/solution.svg'
import Link from 'next/link'
import ContactUs from '@/app/components/ContactUs'
import MessageNotification from '@/app/components/MessageNotification'
import MowasscoContactUs from '../../../../../public/Images/MowasscoContactUs.svg'

export default function KentradeContactSection() {
    const [showContact, setShowContact] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleFormSubmit = () => {
        // Show the notification after form submission
        setShowContact(false);
        setShowNotification(true);
    };

    const handleCloseClick = () => {
        setShowNotification(false);
    }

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
    }
    return (
        <div className='flex flex-col md:flex-row py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='md:w-1/2'>
                <SectionHeader text={'Contact Us Today'} />
                <Image
                    src={MowasscoContactUs}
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
                className='flex flex-col justify-center md:w-1/2 gap-10'>
                <p>To receive a free white paper on Business Process Mapping and IT Consulting, contact us at <Link className='text-primary font-semibold hover:text-black' href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</Link></p>
                <p>Transform your business process today with Info Gain Consulting</p>
                <div className='flex flex-col text-primary gap-3'>
                    <p className='text-black'>For more information contact:</p>
                    <Link className="hover:text-black font-semibold" href={'https://www.linkedin.com/in/skioko/'}>Shadrack Kioko</Link>
                    <Link href="mailto:skioko@infogainconsulting.com" className="hover:text-black font-semibold">
                        skioko@infogainconsulting.com
                    </Link>
                    <Link href="tel:+254727140583" className="hover:text-black font-semibold">+254-727-140-583</Link>
                </div>


            </motion.div>
            {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit} />}
            {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
        </div>
    )
}
