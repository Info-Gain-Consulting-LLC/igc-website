"use client";
import { useEffect, useState } from "react";
import { NextSeo } from 'next-seo';
import { motion } from "framer-motion"
import Image from "next/image";
import Hero from "../../public/Images/hero.jpg"
import SolutionsCard from "./components/SolutionsCard";
import SectionHeader from "./components/SectionHeader";
import ContactForm from "./components/ContactForm";
import Case from "./assets/Case";
import Bid from "./assets/Bid";
import Grants from "./assets/Grants";
import Service from "./assets/Service";
import Ict from "./assets/Ict";
import Business from "./assets/Business";
import solutionsData from "./data/solutions.json"
import MessageNotification from "./components/MessageNotification";
import ContactUs from "./components/ContactUs";

export default function Home() {
  const [solutions, setSolutions] = useState([]);
  const [showContact, setShowContact] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Set solutions data from JSON file
    setSolutions(solutionsData.solutions);
  }, []);

  const iconComponents = {
    case: Case,
    bid: Bid,
    grants: Grants,
    service: Service,
    ict: Ict,
    business: Business,
  };

  const handleFormSubmit = () => {
    // Show the notification after form submission
    setShowContact(false);
    setShowNotification(true);
  };

  const handleCloseClick = () => {
    setShowNotification(false);
  }
  return (
    <main className="flex flex-col">
      <NextSeo
            title="Info Gain Consulting Kenya Solutions"
            description="Official Site for Info Gain Consulting KE Solutions"
        />
     <div className="relative overflow-hidden md:h-[300px] xl:h-[300px]">
        <Image
          src={Hero}
          className="w-full"
          height={300}
          width={1440}
          alt="Hero Section Image"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacity to-transparent"></div>
        <motion.div 
          className="absolute top-1/2 left-0 transform -translate-y-1/2 text-white z-10 "
          initial={{ opacity: 0, x: -100 }} // Initial state: hidden and shifted downwards
          animate={{ opacity: 1, x: 0 }} // Animation: fade in and move upwards to its original position
          transition={{ duration: 1.5, delay: 0.2 }} // Animation duration and delay
        >
        <SectionHeader text={"Our Solutions"} className={'text-white'} />
      </motion.div>
      </div>
    
    <div id="solutions" className="py-10 md:py-20 md:px-20 lg:py-10  lg:px-10 2xl:px-20 flex flex-col justify-center text-center">
      <div className="px-10 pb-5 md:pb-0 lg:px-40 xl:px-80">
        <h2 className="text-primary text-3xl md:text-5xl font-bold">Take a look at the solutions we offer</h2>
        <h4 className="p-2 text-base font-semibold">Find out what we at Info Gain Consulting do</h4>
      </div>
      <motion.div 
          className="p-10 xl:px-14 2xl:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-8"
          initial={{ opacity: 0, y: 100 }} // Initial state: hidden and shifted downwards
          animate={{ opacity: 1, y: 0 }} // Animation: fade in and move upwards to its original position
          transition={{ duration: 1.5, delay: 0.2 }} // Animation duration and delay
        >
          {solutions.map((solution) => {
            const Icon = iconComponents[solution.icon];
            return (
                <SolutionsCard
                  key={solution.id}
                  id={solution.id}
                  icon={<Icon className="h-12 w-12 stroke-primary group-hover/card:stroke-white" />}
                  title={solution.title}
                  description={solution.description}
                />
            );
          })}
        </motion.div>
    </div>
    <div className="flex flex-col pb-10">
      <SectionHeader text={"Contact Us"} />
      <ContactForm onFormSubmit={handleFormSubmit} />
      {showContact && <ContactUs handleFormSubmit={handleFormSubmit} setShowContact={setShowContact} /> }
    </div>
    {showNotification && <MessageNotification handleCloseClick={()=>handleCloseClick()} />}
    </main>
  );
}
