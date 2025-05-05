"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import { motion } from "framer-motion";
import BCMSDashboard from '../../../../../public/Images/bcms-dashboard.png';
import BCMSContract from '../../../../../public/Images/bcms-contract.png';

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
          Are you looking for a way to improve your procurement process efficiency? Do you want to streamline your bid and contract management while ensuring compliance and transparency?
        </h4>
        <h4 className='font-medium'>
          Take a look at our <span className='font-bold'>Bid and Contract Management Software</span>
        </h4>
      </div>
      <div className='flex flex-col md:flex-row justify-center gap-12 py-10'>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>BCMS Dashboard</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={BCMSDashboard}
            height={400}
            width={600}
            alt="BCMS Dashboard Screenshot"
            quality={100}
            onClick={() => openModal(BCMSDashboard.src)}
          />
        </div>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>BCMS Contract View</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={BCMSContract}
            height={400}
            width={600}
            alt="BCMS Contract View Screenshot"
            quality={100}
            onClick={() => openModal(BCMSContract.src)}
          />
        </div>
      </div>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        className='flex justify-center text-center text-white bg-primary p-10'
      >
        <p>Our Bid and Contract Management Solution is a comprehensive platform designed to streamline and automate the entire procurement process. From bid request initiation and preparation to evaluation, contract management, and performance monitoring, our solution provides the tools you need to make your procurement processes more efficient, transparent, and compliant with regulations. With customizable templates, powerful analytics, and secure integrations, you can enhance your decision-making capabilities while maintaining complete oversight of your procurement activities.</p>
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