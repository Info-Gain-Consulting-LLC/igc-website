"use client";
import Image from 'next/image';
import React, { useState } from 'react';
import { motion } from "framer-motion";
import SRMSForm from '../../../../../public/Images/srms-form.png';
import SRMSDashboard from '../../../../../public/Images/srms-dash.png';
import SRMSList from '../../../../../public/Images/srms-list.png';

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
          Are you looking for a way to improve your employee satisfaction and retention? Do you want to streamline your internal service request process and make it more efficient and transparent?
        </h4>
        <h4 className='font-medium'>
          Take a look at our <span className='font-bold'>Service Request Management Software</span>
        </h4>
      </div>
      <div className='flex flex-col md:flex-row justify-center gap-12 py-10'>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>Service Request Portal</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={SRMSList}
            height={400}
            width={600}
            alt="SRMS Portal Screenshot"
            quality={100}
            onClick={() => openModal(SRMSList.src)}
          />
        </div>
        <div className='flex flex-col text-center gap-2'>
          <h4 className='font-medium text-primary'>Service Request Form</h4>
          <Image
            className='rounded-xl shadow-2xl cursor-pointer transition-transform duration-300 ease-in-out transform hover:scale-105'
            src={SRMSForm}
            height={200}
            width={600}
            alt="Service Request Form Screenshot"
            quality={100}
            onClick={() => openModal(SRMSForm.src)}
          />
        </div>
      </div>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        className='flex justify-center text-center text-white bg-primary p-10'
      >
        <p>Our Service Request Solution is a web-based platform that allows your employees to submit service requests for various needs, such as travel allowance, equipment procurement, IT support, etc. The platform provides a user-friendly portal where employees can log in and choose from a list of predefined services categorized by department. Once they submit their request, it undergoes an internal approval workflow, starting with the head of the division for initial approval. After that, the request is assigned to a supervisor and an officer responsible for actioning and fulfilling the request.</p>
      </motion.div>

      {/* Modal for full-screen image */}
      {isModalOpen && (
        <div className='fixed inset-0 flex items-center justify-center bg-black bg-opacity-75 z-50'>
          <div className='relative'>
            <button
              className='absolute top-2 right-2 text-primary text-4xl font-bold hover:text-black'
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
