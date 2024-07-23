"use client"
import Image from 'next/image'
import React from 'react'
import { motion } from "framer-motion"
import CMSCaseIntake from '../../../../../public/Images/CMSCaseintake.PNG'
import CMSDashboard from '../../../../../public/Images/cms-dash.png'

export default function ScreenshotSection() {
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
    <div className='flex flex-col bg-white p-10'>
      <div className='text-center'>
        <h4 className='text-xl'>Are you looking for a way to improve your case management processes and outcomes? Do you want to reduce the time and effort spent on handling cases from various sources and scenarios?</h4>
        <h4 className='text-xl'>Take a look at our <span className='font-bold'>Case Management Software</span></h4>
      </div>
      <div className='flex flex-col md:flex-row justify-center gap-12 py-10'>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>CMS Dashboard</h4>
          <Image
              className='rounded-xl shadow-2xl'
              src={CMSDashboard}
              height={400}
              width={600}
              alt="CMS Dashboard Screenshot"
              quality={100}
          />
        </div>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>CMS Case Intake</h4>
          <Image
              className='rounded-xl shadow-2xl'
              src={CMSCaseIntake}
              height={400}
              width={600}
              alt="CMS Case Intake Screenshot"
              quality={100}
          />
        </div>
      </div>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible" 
        className='flex justify-center text-center text-white bg-primary p-5'>
        <p>Our Case Management Solution is a powerful tool that can help you capture, manage, and resolve cases more efficiently and effectively. Whether you are dealing with public submissions, internal complaints, or ticket management systems, our solution can help you handle them with ease.</p>
      </motion.div>
    </div>
  )
}
