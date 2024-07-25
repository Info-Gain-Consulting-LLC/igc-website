"use client"
import React, { useState } from 'react';
import { motion } from "framer-motion"
import Button from './Button';
import ContactUs from './ContactUs';
import MessageNotification from './MessageNotification';
import Link from 'next/link';

export default function CallToAction({ className, text, button, link}) {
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
      <p className="text-white text-lg md:text-xl lg:text-2xl font-bold text-center">{text}</p>
      <Link href={link} className='rounded-full py-2 px-10 bg-white text-primary hover:bg-black font-semibold hover:text-white transition duration-300 ease-in-out'>{button}</Link>
    </motion.div>
  );
}
