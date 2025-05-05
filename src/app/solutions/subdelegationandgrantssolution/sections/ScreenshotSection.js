"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import { motion } from "framer-motion";
import SDGSDashboard from '../../../../../public/Images/bcms-dashboard.png';
import SDGSPartner from '../../../../../public/Images/bcms-contract.png';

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
          Are you looking for a way to streamline your sub-delegation and grants management process? Do you want to improve efficiency, transparency, and accountability in implementing continental and regional priority programs and projects?
        </h4>
        <h4 className='font-medium'>
          Take a look at our <span className='font-bold'>Sub-Delegation and Grants Solution</span>
        </h4>
      </div>
      <div className='flex flex-col md:flex-row justify-center gap-12 py-10'>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>SDGS Dashboard</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={SDGSDashboard}
            height={400}
            width={600}
            alt="SDGS Dashboard Screenshot"
            quality={100}
            onClick={() => openModal(SDGSDashboard.src)}
          />
        </div>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>SDGS Partner Portal</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={SDGSPartner}
            height={400}
            width={600}
            alt="SDGS Partner Portal Screenshot"
            quality={100}
            onClick={() => openModal(SDGSPartner.src)}
          />
        </div>
      </div>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        className='flex justify-center text-center text-white bg-primary p-10'
      >
        <p>Our Sub-Delegation and Grants Solution (SDGS) is a comprehensive platform that digitizes and automates the entire grant management cycle, from pre-engagement to evaluation and feedback. With SDGS, you can easily register and communicate with potential partners, prepare and publish call for proposals (CFP) documents, collect and evaluate responses using a robust evaluation framework, award and sign contracts with selected partners, and monitor and evaluate their performance using real-time data and analytics.</p>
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