"use client";
import React, { useState } from 'react';
import { motion } from "framer-motion"
import Image from "next/image";
import SolutionHero from "../../../../public/Images/solutions.jpg";
import SolutionSVG from "../../../../public/Images/solution.svg";
import SectionHeader from "../../components/SectionHeader";
import ChevronRight from "@/app/assets/ChevronRight";
import { usePathname } from 'next/navigation'

// Import your solutions data JSON file
import solutionsData from "../../data/solutions.json";
import Link from "next/link";
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';
import BackButton from '@/app/components/BackButton';
import Breadcrumb from '@/app/components/Breadcrumb';

export default function Page() {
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

  const pathname = usePathname()
  const parts = pathname.split('/'); // Split the pathname by '/'
  const solutionId = parts[2];

  // Find the selected solution data from the solutionsData array based on the solutionId
  const selectedSolution = solutionsData.solutions.find(
    (solution) => solution.id === parseInt(solutionId)
  );

  if (!selectedSolution) {
    // Handle the case when the solution is not found
    return <div>Solution not found</div>;
  }

  const { title, sections } = selectedSolution;

  return (
    <main className="flex flex-col">
      <div className="relative overflow-hidden md:h-[300px]">
        <Image
          src={SolutionHero}
          className="w-full object-cover object-center"
          alt="Hero Section Image"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacitypage to-transparent"></div>
        <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
          <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">Our Solutions</h3>
        </div>
      </div>
      <div className="relative flex flex-col pb-10">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
        <Breadcrumb title={title} />
        <SectionHeader text={title} />
        <div className="flex flex-col lg:flex-row px-5 md:px-10 lg:px-20">
          <motion.div 
            className="p-5 text-center md:text-left lg:w-3/5"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
          >
            {sections.map((section, index) => {
              switch (section.type) {
                case 'paragraph':
                  return <p className='text-primary font-medium py-2 md:text-justify' key={index} dangerouslySetInnerHTML={{ __html: section.content }} />;
                case 'heading':
                  const Heading = `h${section.level}`;
                  return <motion.div 
                          key={index}
                          initial={{ opacity: 0 ,x:-100 }}
                          whileInView={{ opacity: 1, x:0 }}
                          transition={{ duration: 1.5, delay: 0.2 }}>
                            <Heading key={index} className='font-bold text-black text-xl py-2'>{section.content}</Heading>
                          </motion.div>;
                case 'list':
                  return (
                    <ul key={index}>
                      {section.items.map((item, itemIndex) => (
                        <li className='text-primary font-medium' key={itemIndex}> {item}</li>
                      ))}
                    </ul>
                  );
                default:
                  return null;
              }
            })}
          </motion.div>
          <div className="flex flex-col justify-center items-center lg:w-2/5">
            <Image
              src={SolutionSVG}
              className="lg:w-full"
              height={360}
              width={460}
              alt="Solution Page Svg"
              quality={100}
            />
            <div className="pt-7 px-4 w-full group/button">
              <Link /*onClick={()=>setShowContact(true)}*/ href="/#contact" className="flex flex-row justify-center py-2 px-10 md:px-20 bg-transparent hover:bg-primary border-2 border-primary text-primary group-hover/button:text-white group-hover/button:font-semibold rounded-md relative">
                Request a Demo
                <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-primary group-hover/button:stroke-white" />
              </Link>
            </div>
            <BackButton />
          </div>
        </div>
      </div>
      {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit}/>}
      {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
    </main>
  );
}
