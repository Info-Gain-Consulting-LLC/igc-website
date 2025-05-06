"use client";
import { useEffect, useState } from "react";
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
import YoutubeEmbed from "./components/YoutubeEmbed";
import { Scale, Truck } from "lucide-react";

export default function Home() {
  const [solutions, setSolutions] = useState([]);
  const [showContact, setShowContact] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Set solutions data from JSON file
    setSolutions(solutionsData.solutions);
  }, []);

  const iconComponents = {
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
      <div className="relative overflow-hidden md:h-[200px] xl:h-[300px]">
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
      <section className="py-10">
        <div className="container mx-auto px-8">
          <SectionHeader text={"Company Profile"} />
          <div className="flex flex-col md:flex-row">
            <div className="text-center md:text-left md:w-1/2 md:pr-10">
              <p className="mb-4">
                Info Gain Consulting (IGC) is a Capability Maturity Model Integration (CMMI) Level 3-appraised, 8(a) certified Small Business headquartered in the Washington, DC area. We have operations in Kenya since 2016. IGC is a leading Technology Consulting and Program Management company specializing in solving business problems using technology. We are committed to delivering innovative solutions that drive the success of our clients. Our team values creativity, collaboration, and continuous learning.
              </p>
            </div>
            <div className="md:w-1/2 mt-6 md:mt-0">
              <div className="flex justify-center w-full">
                <YoutubeEmbed embedId="uIq9JCmNE-c?si=osqMUOSxzMqu-M7c"/>
              </div>
            </div>
          </div>
        </div>
    </section>
    <div id="solutions" className="py-10 md:px-10 lg:px-10 2xl:px-20 flex flex-col justify-center text-center">
      <div className="px-10 pb-5 md:pb-0 lg:px-40 xl:px-80">
        <h2 className="text-primary text-3xl md:text-5xl font-bold">Take a look at the solutions we offer</h2>
        <h4 className="p-2 text-base font-semibold">Find out what we at Info Gain Consulting do</h4>
      </div>
      <motion.div 
          className="p-10 md:py-5 xl:px-14 2xl:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-8"
          initial={{ opacity: 0, y: 100 }} // Initial state: hidden and shifted downwards
          animate={{ opacity: 1, y: 0 }} // Animation: fade in and move upwards to its original position
          transition={{ duration: 1.5, delay: 0.2 }} // Animation duration and delay
        >
          <SolutionsCard
            id={1}
            icon={<Case className="h-12 w-12 stroke-primary group-hover/card:stroke-white" />}
            title={'Case Management'}
            description={'Welcome to our comprehensive Case Management Solution, designed to streamline the handling of cases within your organization or institution.'}
            link={'/solutions/casemanagementsolution'}
          />
          <SolutionsCard
            id={2}
            icon={<Bid className="h-12 w-12 stroke-primary group-hover/card:stroke-white" />}
            title={'Bid and Contract'}
            description={'Welcome to Info Gain Consulting revolutionary Bid and Contract Management solution, your ultimate tool for streamlining procurement processes.'}
            link={'/solutions/bidandcontractsolution'}
          />
          <SolutionsCard
            id={3}
            icon={<Grants className="h-12 w-12 stroke-primary group-hover/card:stroke-white" />}
            title={'Sub-Delegation and Grants'}
            description={'Discover the Sub-Delegation and Grants Solution: Revolutionizing project management with Microsoft technology for streamlined grant processes.'}
            link={'/solutions/subdelegationandgrantssolution'}
          />
          <SolutionsCard
            id={4}
            icon={<Service className="h-12 w-12 stroke-primary group-hover/card:stroke-white" />}
            title={'Service Request'}
            description={'Our Service Request Solution provides a comprehensive platform for employees to efficiently request services within your organization.'}
            link={'/solutions/servicerequestsolution'}
          />
          <SolutionsCard
            id={7}
            icon={<Scale className="h-12 w-12 stroke-1 stroke-primary group-hover/card:stroke-white" />}
            title={'Legal Management'}
            description={'Our Legal Management System is a comprehensive platform designed to optimize and automate the workflows of legal firms and departments'}
            link={'/solutions/legalmanagementsolution'}
          />
          <SolutionsCard
            id={8}
            icon={<Truck className="h-12 w-12 stroke-1 stroke-primary group-hover/card:stroke-white" />}
            title={'Clearing & Forwarding Management'}
            description={'Our Clearing and Forwarding Management System is a comprehensive platform designed to streamline cargo handling processes and automate documentation workflows'}
            link={'/solutions/clearingandforwardingsolution'}
          />
          <SolutionsCard
            id={5}
            icon={<Business className="h-12 w-12 stroke-1 stroke-primary group-hover/card:stroke-white" />}
            title={'ICT Infrastructure'}
            description={'Offering comprehensive IT infrastructure solutions including data center setup and equipment installation.'}
            link={'/solutions/ictinfrastructure'}
          />
          <SolutionsCard
            id={6}
            icon={<Business className="h-12 w-12 stroke-1 stroke-primary group-hover/card:stroke-white" />}
            title={'Business Process Improvement'}
            description={'Offering enhanced workflows through process reviews, software recommendations, and performance gap analyses.'}
            link={'/solutions/businessprocessimprovement'}
          />
          {solutions.map((solution) => {
            const IconComponent = iconComponents[solution.icon];
            return (
                <SolutionsCard
                  key={solution.id}
                  id={solution.id}
                  icon={<IconComponent className="h-12 w-12 stroke-primary group-hover/card:stroke-white" />}
                  title={solution.title}
                  description={solution.description}
                  link={`/solutions/${solution.id}`}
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
    {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
    </main>
  );
}