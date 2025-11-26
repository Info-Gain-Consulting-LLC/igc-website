"use client"
import SectionHeader from '@/app/components/SectionHeader'
import Image from 'next/image'
import React, { useState } from 'react'
import { motion } from "framer-motion"
import SolutionSVG from '../../../../../public/Images/solution.svg'
import Link from 'next/link'
import ContactUs from '@/app/components/ContactUs'
import MessageNotification from '@/app/components/MessageNotification'

export default function ContactSection() {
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
                <SectionHeader text={'Get Involved'} />
                <Image
                    src={SolutionSVG}
                    className="h-[90%] w-full mt-5"
                    height={360}
                    width={460}
                    alt="Solution Page Svg"
                    quality={100}
                />
            </div>
            <motion.div
                variants={sectionVariants}
                initial="hidden"
                whileInView="visible"
                className='flex flex-col justify-center md:w-1/2 gap-10'>
                <p>To receive a free white paper on Case Management Systems and learn how Info Gain can help transform your organization&apos;s operations, click on the link below <span className='cursor-pointer text-primary font-semibold hover:text-black' onClick={() => setShowContact(true)}>Case Management System White Paper</span> or contact us at <Link className='text-primary font-semibold hover:text-black' href="mailto:enquiries@infogainconsulting.com">enquiries@infogainconsulting.com</Link></p>
                <p>Transform your case management process today with Info Gain Consulting</p>
                <p>Take a look at our <Link className='text-primary font-semibold hover:text-black' href={'/solutions/casemanagementsolution'}>Case Management Solution</Link></p>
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
