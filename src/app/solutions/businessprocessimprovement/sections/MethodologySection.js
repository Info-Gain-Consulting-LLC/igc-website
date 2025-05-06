"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';

export default function MethodologySection() {
  const methodologySteps = [
    {
      number: "01",
      title: "Process Discovery & Assessment",
      description: "Comprehensive review of existing processes through interviews, documentation analysis, and direct observation to create an accurate baseline understanding.",
      points: [
        "Stakeholder interviews across all levels",
        "Current process documentation review",
        "Direct workflow observation",
        "Pain point identification",
        "Data collection and preliminary analysis"
      ]
    },
    {
      number: "02",
      title: "Analysis & Gap Identification",
      description: "Detailed analysis of current processes against industry benchmarks and best practices to identify performance gaps and improvement opportunities.",
      points: [
        "Process modeling and mapping",
        "Value stream analysis",
        "Root cause identification",
        "Benchmarking against industry standards",
        "Quantification of performance gaps"
      ]
    },
    {
      number: "03",
      title: "Solution Design & Optimization",
      description: "Collaborative development of improved process designs with a focus on efficiency, quality, cost reduction, and strategic alignment.",
      points: [
        "Process redesign workshops",
        "Software solution evaluation",
        "Automation opportunity assessment",
        "Future state process mapping",
        "ROI and cost-benefit analysis"
      ]
    },
    {
      number: "04",
      title: "Implementation Planning",
      description: "Creation of a detailed implementation roadmap with clear timelines, responsibilities, and resource requirements to guide the transformation.",
      points: [
        "Phased implementation planning",
        "Resource allocation guidance",
        "Risk assessment and mitigation",
        "Change management strategy",
        "Communication plan development"
      ]
    },
    {
      number: "05",
      title: "Implementation Support",
      description: "Expert guidance and support throughout the implementation process to ensure successful adoption and realization of expected benefits.",
      points: [
        "Implementation oversight",
        "Staff training development",
        "Transition management",
        "Issue resolution support",
        "Adoption monitoring"
      ]
    },
    {
      number: "06",
      title: "Performance Measurement & Continuous Improvement",
      description: "Establishment of KPIs and monitoring mechanisms to measure improvement outcomes and identify opportunities for ongoing optimization.",
      points: [
        "KPI definition and tracking",
        "Performance dashboard creation",
        "Results measurement against baseline",
        "Continuous improvement framework",
        "Sustainability planning"
      ]
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader text="Our Methodology" />
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto text-gray-700 mb-16"
        >
          We follow a structured, proven methodology that delivers consistent results across industries and organization types. Our six-phase approach ensures thorough analysis, practical solutions, and sustainable improvements.
        </motion.p>
        
        <div className="relative">
          {/* Central vertical line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-1 bg-primary/20 hidden lg:block"></div>
          
          <div className="space-y-16 relative">
            {methodologySteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.1 }}
                className="relative"
              >
                {/* Horizontal connector to central line (desktop only) */}
                <div className={`absolute top-10 ${index % 2 === 0 ? 'right-1/2' : 'left-1/2'} w-[10%] h-0.5 bg-primary/20 hidden lg:block`}></div>
                
                <div className={`flex flex-col lg:flex-row items-center ${index % 2 === 0 ? '' : 'lg:flex-row-reverse'} gap-8`}>
                  {/* Step number and title */}
                  <div className="lg:w-1/2 flex flex-col items-center lg:items-end lg:pr-16 lg:pl-16">
                    <div className={`flex flex-col ${index % 2 === 0 ? 'lg:items-end' : 'lg:items-start'} items-center gap-4`}>
                      <div className="w-20 h-20 rounded-full bg-primary text-white flex items-center justify-center text-3xl font-bold shadow-lg transform transition-transform duration-300 hover:scale-110">
                        {step.number}
                      </div>
                      <h3 className="text-xl lg:text-2xl font-bold text-gray-800 text-center">{step.title}</h3>
                    </div>
                  </div>
                  
                  {/* Step description and points */}
                  <div className="lg:w-1/2 bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 lg:ml-16 lg:mr-16">
                    <p className="text-gray-700 mb-4">{step.description}</p>
                    <ul className="grid grid-cols-1 gap-2">
                      {step.points.map((point, pointIndex) => (
                        <li key={pointIndex} className="flex items-start gap-3">
                          <div className="h-6 w-6 rounded-full bg-primary/10 flex-shrink-0 flex items-center justify-center mt-0.5">
                            <div className="h-2.5 w-2.5 rounded-full bg-primary"></div>
                          </div>
                          <span className="text-gray-600">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}