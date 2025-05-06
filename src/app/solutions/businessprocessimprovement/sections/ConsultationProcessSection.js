"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import { CheckCircle, PhoneCall, CalendarDays, FileSpreadsheet,Lightbulb, Handshake, Presentation } from 'lucide-react';

export default function ConsultationProcessSection() {
  const consultationSteps = [
    {
      icon: PhoneCall,
      title: "Initial Discovery Call",
      description: "A 30-minute call to understand your business challenges, objectives, and process improvement needs.",
      button: "Free"
    },
    {
      icon: CalendarDays,
      title: "Scoping Meeting",
      description: "A detailed discussion to define the scope, approach, and expected outcomes of the engagement.",
      button: "Free"
    },
    {
      icon: FileSpreadsheet,
      title: "Proposal & Agreement",
      description: "We provide a detailed proposal outlining our approach, timeline, deliverables, and pricing.",
      button: "Free"
    },
    {
      icon: Lightbulb,
      title: "Kickoff Workshop",
      description: "A collaborative session to align objectives, introduce methodologies, and establish the project plan.",
      button: "Paid"
    },
    {
      icon: Presentation,
      title: "Execution & Delivery",
      description: "We execute the agreed process improvement approach and deliver results according to established timeline.",
      button: "Paid"
    },
    {
      icon: Handshake,
      title: "Follow-up & Support",
      description: "After implementation, we provide follow-up support to ensure sustainable improvements.",
      button: "Optional"
    }
  ];

  // Function to render the icon dynamically
  const renderIcon = (IconComponent) => {
    if (!IconComponent) return null;
    return <IconComponent className="h-6 w-6 text-primary" />;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="px-10 lg:px-20">
        <SectionHeader text="Our Consultation Process" />
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-4xl mx-auto text-gray-700 mb-16"
        >
          We follow a structured, transparent consultation process designed to understand your needs, deliver value, and ensure successful implementation.
        </motion.p>
        
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-1/2 top-8 bottom-8 w-0.5 bg-primary/30 hidden lg:block"></div>
          
          <div className="space-y-16">
            {consultationSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-8 relative z-10`}
              >
                <div className={`lg:w-1/2 flex ${index % 2 === 0 ? 'lg:justify-end' : 'lg:justify-start'}`}>
                  <div className="bg-white p-6 rounded-xl shadow-lg max-w-md">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-primary/10 rounded-full flex-shrink-0">
                        {renderIcon(step.icon)}
                      </div>
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <h3 className="text-lg font-bold text-gray-800">{step.title}</h3>
                          <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                            step.button === 'Free' 
                              ? 'bg-green-100 text-green-700' 
                              : step.button === 'Paid' 
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-700'
                          }`}>
                            {step.button}
                          </span>
                        </div>
                        <p className="text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-12 flex justify-center">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center text-lg font-bold">
                    {index + 1}
                  </div>
                </div>
                
                <div className="lg:w-1/2 hidden lg:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}