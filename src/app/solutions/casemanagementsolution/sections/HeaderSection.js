"use client"
import Button from '@/app/components/Button'
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';
import React, { useState } from 'react'
import { motion } from "framer-motion"
import SectionHeader from '@/app/components/SectionHeader';

export default function HeaderSection() {
    const [showContact, setShowContact] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleFormSubmit = () => {
        // Show the notification after form submission
        setShowContact(false);
        setShowNotification(true);
        };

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
    <div className='flex flex-col md:flex-row bg-primary text-white text-center md:text-left py-16 px-10 lg:px-20 gap-10'>
        <motion.div
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible" 
            className='flex flex-col justify-center md:w-3/4 gap-10'
        >
            <SectionHeader text={'Case Management Solution'} className={'text-white'}/>
            <h4 className='text-xl font-semibold'>Welcome to our comprehensive Case Management Solution, designed to streamline the handling of cases within your organization or institution.</h4>
            <Button type='SECONDARY' className={'text-black lg:w-1/3 xl:w-1/5 hover:bg-primary hover:text-white hover:border-2 hover:border-white'} name={'Request a Demo'} onClick={()=>setShowContact(true)}/>
        </motion.div>
        {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit}/>}
        {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
    </div>
  )
}
