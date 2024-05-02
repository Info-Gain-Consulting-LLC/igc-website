"use client"
import Image from 'next/image'
import React from 'react'
import PrivacyImg from '../../../public/Images/privacy.jpg'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeader from '../components/SectionHeader'
import { motion } from "framer-motion"
import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <main className='flex flex-col'>
        <div className="relative overflow-hidden md:h-[300px]">
            <Image
                src={PrivacyImg}
                className="w-full object-cover object-center"
                alt="Hero Section Image"
                quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacitypage to-transparent"></div>
            <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
            <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">Privacy Policy</h3>
            </div>
        </div>
        <div className='relative flex flex-col pb-10'>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
            <Breadcrumb title={'Privacy Policy'} />
            <SectionHeader text={'Info Gain Consulting Privacy Policy'} />
            <div className='flex flex-col p-5  md:px-10 lg:px-20'>
                <p className='text-primary font-medium md:text-justify'>
                    This Privacy Policy sets out how Info Gain Consulting and its subsidiaries (“we”, “us” or “our”) use and protect any information that you give us when you use our App (“Info Gain Case Management Solution”). Info Gain is committed to ensuring that your privacy is protected. Should we ask you to provide certain information by which you can be identified when using this App, then you can be assured that it will only be used in accordance with this Privacy Policy. This policy is effective from 19th April 2023
                </p>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    1. What information do we collect?
                </motion.h2>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may collect the following information from you:
                </p>
                <ul className='list-disc list-inside'>
                    <li className='text-primary font-medium md:text-justify py-2'><strong>Personal information</strong>, such as your name, email address, and other contact information.</li>
                    <li className='text-primary font-medium md:text-justify py-2'><strong>Usage information</strong>, such as information about how you use the App, your device information, and your browser information.</li>
                    <li className='text-primary font-medium md:text-justify py-2'><strong>Other information</strong>, such as information you provide us voluntarily, or information from other sources, such as social media platforms.</li>
                </ul>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    2. How do we use the information we collect?
                </motion.h2>
                    <p className='text-primary font-medium py-2 md:text-justify'>
                        We use the information we collect from you to:
                    </p>    
                    <ul className='list-disc list-inside'>
                        <li className='text-primary font-medium md:text-justify py-2'>Provide and improve our App and services.</li>
                        <li className='text-primary font-medium md:text-justify py-2'>Respond to your requests and inquiries.</li>
                        <li className='text-primary font-medium md:text-justify py-2'>Send you promotional information about our products and services, where you have provided your consent.</li>
                        <li className='text-primary font-medium md:text-justify py-2'>Comply with our legal obligations and protect our legal rights.</li>
                    </ul>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    3. How do we protect your information?
                </motion.h2>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We are committed to ensuring that your information is secure. In order to prevent unauthorized access or disclosure, we have put in place suitable physical, electronic, and managerial procedures to safeguard and secure the information we collect.
                </p>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    4. Do we share your information?
                </motion.h2>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may share your information with third parties, such as our service providers and partners, where necessary to provide you with our services, or as required by law. We will not sell, distribute, or lease your personal information to third parties unless we have your permission or are required by law to do so.
                </p>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    5. How long do we keep your information?
                </motion.h2>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We will retain your information only for as long as necessary for the purposes set out in this Privacy Policy, unless a longer retention period is required by law.
                </p>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    6. Your rights
                </motion.h2>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    You have certain rights with respect to your personal information, including the right to access, correct, delete, or restrict the use of your personal information. You may also withdraw your consent to the processing of your personal information at any time. To exercise your rights, please contact us using the contact details provided below.
                </p>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    7. Changes to this Privacy Policy
                </motion.h2>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may update this Privacy Policy from time to time by posting a new version on our website. You should check this page occasionally to ensure that you are happy with any changes.
                </p>
                <motion.h2
                    className='font-bold text-black text-xl py-2'
                    initial={{ opacity: 0 ,x:-100 }}
                    whileInView={{ opacity: 1, x:0 }}
                    transition={{ duration: 1.5, delay: 0.2 }}
                >
                    8. Contact us
                </motion.h2>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    If you have any questions or concerns about this Privacy Policy, please contact us at
                </p>
                <Link className="pt-2 text-primary font-semibold hover:text-black cursor-pointer z-50" href="https://goo.gl/maps/GtnJWJHzQ7iSVQFW6" target="_blank" rel="noopener">1640 Boro Pl #502<br/>Mclean, VA 22102. USA</Link>
                <Link href="tel:+1-703-755-0821 " className=" text-primary font-semibold hover:text-black hover:border-b-white z-50">+1-703-755-0821 </Link>
                <h3 className='text-primary font-semibold cursor-pointer'>ask@momentum.biz</h3>
            </div>
        </div>
    </main>
  )
}
