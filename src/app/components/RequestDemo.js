"use client"
import React, { useState } from 'react'
import Image from "next/image";
import SolutionSVG from '../../../public/Images/solution.svg'
import MessageNotification from './MessageNotification';
import ContactUs from './ContactUs';
import ChevronRight from '../assets/ChevronRight';
import BackButton from './BackButton';

export default function RequestDemo() {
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

  return (
    <div className="flex flex-col justify-start items-center lg:w-2/5">
        <Image
            src={SolutionSVG}
            className="lg:w-full"
            height={360}
            width={460}
            alt="Solution Page Svg"
            quality={100}
        />
        <div className="pt-7 px-4 w-full group/button">
            <button onClick={()=>setShowContact(true)} className="flex flex-row justify-center w-full py-2 px-10 md:px-20 bg-transparent hover:bg-primary border-2 border-primary text-primary group-hover/button:text-white group-hover/button:font-semibold rounded-md relative">
            Request a Demo
            <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-primary group-hover/button:stroke-white" />
            </button>
        </div>
        <BackButton />
            {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit}/>}
            {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
    </div>
  )
}
