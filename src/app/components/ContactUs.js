import { useState } from "react";
import MessageNotification from "./MessageNotification";
import ContactForm from "./ContactForm";
import Close from "../assets/Close";
import Logo from "./igclogo.svg"
import Image from "next/image";
import { motion } from "framer-motion"

export default function ContactUs({ setShowContact, handleFormSubmit }) {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-gray-900 bg-opacity-50 z-50">
      <motion.div 
        className="relative flex flex-col lg:flex-row rounded-[20px] text-center bg-white max-h-screen 2xl:max-h-[900px] overflow-y-auto"
        initial={{ opacity: 0 ,y:-100 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ duration: 1.5, delay: 0.2 }}  
      >
        <div className="absolute inset-0 bg-gradient-to-tl from-primaryopacity2 to-transparent rounded-bl-[20px] md:rounded-bl-none md:rounded-tr-[20px] rounded-br-[20px]"></div>
        <motion.div 
          className="p-5 lg:p-10 xl:p-32 flex flex-col items-center lg:justify-center text-center"
          initial={{ opacity: 0 ,x:-100 }}
          whileInView={{ opacity: 1, x:0 }}
          transition={{ duration: 1.5, delay: 0.2 }}
        >
          <div className="lg:absolute top-5 md:top-10 text-white z-10 md:p-4">
            <Image 
              src={Logo}
              alt="Info Gain Consulting Logo"
              width={200}
              quality={100}
            />
          </div>
          <div className="flex flex-col">
            <h3 className="text-primary text-3xl lg:text-5xl font-bold">Lets set you up</h3>
            <p className="p-2 text-black font-medium">We would love to hear from you!</p>
          </div>
        </motion.div>
        <div className="p-5 my-5 lg:my-10 mx-5 md:mx-20 lg:mx-32 md:px-10 md:py-5 rounded-3xl bg-primary lg:overflow-auto z-50">
          <ContactForm isPopUp={true} onFormSubmit={handleFormSubmit} />
        </div>
        <div className="absolute top-5 right-3 md:-right-2 transform -translate-y-1/2 text-white z-10 md:p-4">
          <button onClick={() => setShowContact(false)}>
            <Close className="h-6 w-6 stroke-primary hover:fill-white cursor-pointer" />
          </button>
        </div>
      </motion.div>
    </div>
  )
}
