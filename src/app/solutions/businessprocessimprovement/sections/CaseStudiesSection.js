"use client"
import React, { useState } from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default function CaseStudiesSection() {
  const [activeCase, setActiveCase] = useState(0);
  
  const caseStudies = [
    {
      title: "KenTrade Process Optimization",
      category: "Government Agency",
      image: "/Images/kentrade.png",
      summary: "Streamlined trade processes and enhanced PGA integration for improved operational efficiency.",
      results: [
        "Improved integration with 35 Partner Government Agencies",
        "Enhanced electronic payment system and documentation",
        "Streamlined process workflows reducing manual interventions",
        "Improved ICT infrastructure capacity and scalability"
      ],
      link: "/casestudies/kentrade"
    },
    {
      title: "MOWASSCO Business Process Mapping",
      category: "Utilities",
      image: "/Images/mowassco.png",
      summary: "Enhanced water supply management through comprehensive business process re-engineering.",
      results: [
        "Redesigned core business processes across all departments",
        "Implemented smart metering and billing automation",
        "Improved ICT infrastructure resilience and security",
        "Enhanced interdepartmental communication and data flow"
      ],
      link: "/casestudies/mowassco"
    },
    {
      title: "IPOA Case Management Enhancement",
      category: "Law Enforcement Oversight",
      image: "/Images/ipoa.png",
      summary: "Transformed complaint handling and investigation workflows for improved accountability.",
      results: [
        "Reduced case processing time from 3 months to 21 days",
        "Eliminated document misplacement issues through digital transformation",
        "Enhanced decision-making through real-time analytics",
        "Improved stakeholder communication and transparency"
      ],
      link: "/casestudies/ipoa"
    }
  ];

  return (
    <section className="py-16 px-10 lg:px-20">
      <SectionHeader text="Case Studies" />
      
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-4xl mx-auto text-gray-700 mb-16"
      >
        Explore how our Business Process Improvement consulting has transformed operations and delivered measurable results for organizations across various industries.
      </motion.p>
      
      <div className="grid md:grid-cols-3 gap-6">
        {caseStudies.map((caseStudy, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`cursor-pointer group transition-all duration-300 rounded-xl overflow-hidden shadow-lg ${activeCase === index ? 'ring-2 ring-primary' : 'hover:shadow-xl'}`}
            onClick={() => setActiveCase(index)}
          >
            <div className="relative h-48">
              <Image
                src={caseStudy.image}
                alt={caseStudy.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent">
                <div className="absolute bottom-4 left-4">
                  <span className="text-xs font-semibold bg-primary/80 text-white px-2 py-1 rounded-full">
                    {caseStudy.category}
                  </span>
                  <h3 className="text-white font-bold mt-2">{caseStudy.title}</h3>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="mt-12 bg-white p-8 rounded-xl shadow-lg border border-gray-100"
      >
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
              {caseStudies[activeCase].category}
            </span>
            <h3 className="text-2xl font-bold text-gray-800 mt-3 mb-4">
              {caseStudies[activeCase].title}
            </h3>
            <p className="text-gray-700 mb-6">
              {caseStudies[activeCase].summary}
            </p>
            <h4 className="font-bold text-gray-800 mb-4">Key Results:</h4>
            <ul className="space-y-2">
              {caseStudies[activeCase].results.map((result, index) => (
                <li key={index} className="flex items-start gap-2">
                  <div className="h-5 w-5 rounded-full bg-primary/10 flex-shrink-0 flex items-center justify-center mt-0.5">
                    <div className="h-2 w-2 rounded-full bg-primary"></div>
                  </div>
                  <span className="text-gray-600">{result}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link href={caseStudies[activeCase].link} className="inline-flex items-center text-primary font-semibold hover:underline group/link">
                Read Full Case Study 
                <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover/link:translate-x-1" />
              </Link>
            </div>
          </div>
          <div className="relative h-64 md:h-auto rounded-lg overflow-hidden">
            <Image
              src={caseStudies[activeCase].image}
              alt={caseStudies[activeCase].title}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}