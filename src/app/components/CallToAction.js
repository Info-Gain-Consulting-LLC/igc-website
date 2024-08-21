"use client"
import React, { useState } from 'react';
import { motion } from "framer-motion"
import Button from './Button';
import ContactUs from './ContactUs';
import MessageNotification from './MessageNotification';
import Link from 'next/link';

export default function CallToAction({ className, text, button,isLink , link}) {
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
            y: '100px',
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
    <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        className={`flex flex-col md:flex-row gap-5 md:gap-20 items-center justify-center p-5 ${className}`}>
      <p className="lg:w-4/5 text-white md:text-lg xl:text-xl  font-semibold text-center">{text}</p>
      {isLink ? 
        <Link href={link} className='rounded-full py-2 px-10 bg-white text-primary hover:bg-black font-semibold hover:text-white border-2 border-white transition duration-300 ease-in-out'>{button}</Link>
        :
        <Button type='SECONDARY' className={'text-black text-center w-full xl:w-1/4 hover:bg-primary hover:text-white hover:border-2 hover:border-white'} name={button} onClick={()=>setShowContact(true)}/>
      }
      {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit}/>}
      {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
    </motion.div>
  );
}
