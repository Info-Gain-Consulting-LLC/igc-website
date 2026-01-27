"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import { motion } from "framer-motion";
import CMSCaseIntake from '../../../../../public/Images/cms-case-intake.png';
import CMSDashboard from '../../../../../public/Images/cms-dash.png';

export default function ScreenshotSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalImageSrc, setModalImageSrc] = useState('');

  const sectionVariants = {
    hidden: {
      opacity: 0,
      y: '100px',
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 1.5,
        delay: 0.2,
        when: 'beforeChildren',
        staggerChildren: 0.2,
      },
    },
  };

  const openModal = (src) => {
    setModalImageSrc(src);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalImageSrc('');
  };

  return (
    <div className='flex flex-col bg-white py-5 px-10 lg:px-20'>
      <div className='text-center'>
        <h4 className='font-medium'>
          Are you looking for a way to improve your case management processes and outcomes? Do you want to reduce the time and effort spent on handling cases from various sources and scenarios?
        </h4>
        <h4 className='font-medium'>
          Take a look at our <span className='font-bold'>Case Management Software</span>
        </h4>
      </div>
      <div className='flex flex-col md:flex-row justify-center gap-12 py-10'>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>CMS Dashboard</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={CMSDashboard}
            height={400}
            width={600}
            alt="CMS Dashboard Screenshot"
            quality={100}
            onClick={() => openModal(CMSDashboard.src)}
          />
        </div>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>CMS Case Intake</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={CMSCaseIntake}
            height={400}
            width={600}
            alt="CMS Case Intake Screenshot"
            quality={100}
            onClick={() => openModal(CMSCaseIntake.src)}
          />
        </div>
      </div>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        className='flex justify-center text-center text-white bg-primary p-10'
      >
        <p>Our Case Management Solution is a powerful tool that can help you capture, manage, and resolve cases more efficiently and effectively. Whether you are dealing with public submissions, internal complaints, or ticket management systems, our solution can help you handle them with ease.</p>
      </motion.div>

      {/* Modal for full-screen image */}
      {isModalOpen && (
        <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50'>
          <div className='relative'>
            <button
              className='absolute top-2 right-2 text-primary md:text-white text-4xl font-bold hover:text-black'
              onClick={closeModal}
            >
              &times;
            </button>
            <Image
              src={modalImageSrc}
              height={800}
              width={1200}
              alt="Full Screen Image"
              quality={100}
              className='max-w-full max-h-screen'
            />
          </div>
        </div>
      )}
    </div>
  );
}
