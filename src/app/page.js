"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import Hero from "../../public/Images/hero.jpg"
import SolutionsCard from "./components/SolutionsCard";
import SectionHeader from "./components/SectionHeader";
import ContactForm from "./components/ContactForm";
import Case from "./assets/Case";
import Bid from "./assets/Bid";
import Grants from "./assets/Grants";
import Service from "./assets/Service";
import solutionsData from "./data/solutions.json"
import MessageNotification from "./components/MessageNotification";


export default function Home() {
  const [solutions, setSolutions] = useState([]);
  const [showNotification, setShowNotification] = useState(false);

  useEffect(() => {
    // Set solutions data from JSON file
    setSolutions(solutionsData.solutions);
  }, []);

  const iconComponents = {
    case: Case,
    bid: Bid,
    grants: Grants,
    service: Service
  };

  const handleFormSubmit = () => {
    // Show the notification after form submission
    setShowNotification(true);
  };

  const handleCloseClick = () => {
    setShowNotification(false);
  }
  return (
    <main className="flex flex-col">
     <div className="relative overflow-hidden md:h-[400px]">
        <Image
          src={Hero}
          className="w-full"
          height={500}
          width={1440}
          alt="Hero Section Image"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacity to-transparent"></div>
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 text-white z-10 ">
        <SectionHeader text={"Our Solutions"} />
      </div>
      </div>
    <div className="py-20 md:px-20 lg:px- flex flex-col justify-center text-center">
      <div className="px-10 lg:px-40 xl:px-80">
        <h2 className="text-primary text-3xl md:text-5xl font-bold">Take a look at the solutions we offer</h2>
        <h4 className="px-2 pt-5 text-black font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h4>
      </div>
      <div className="p-10 xl:px-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 lg:gap-8">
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
      </div>
    </div>
    <div className="flex flex-col pb-10">
      <SectionHeader text={"Contact Us"} />
      <ContactForm onFormSubmit={handleFormSubmit} />
    </div>
    {showNotification && <MessageNotification handleCloseClick={()=>handleCloseClick()} />}
    </main>
  );
}
