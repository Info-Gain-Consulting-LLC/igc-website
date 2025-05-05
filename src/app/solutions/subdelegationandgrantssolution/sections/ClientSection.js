"use client"
import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Globe, Building2, HeartHandshake, GraduationCap, FileText } from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';

const clientTypes = [
  {
    title: "International Development Agencies",
    icon: Globe,
    benefits: [
      "Streamline grant administration",
      "Enhance partner selection process",
      "Monitor program implementation",
      "Ensure compliance with regulations",
      "Generate comprehensive impact reports"
    ]
  },
  {
    title: "Government Organizations",
    icon: Building2,
    benefits: [
      "Improve transparency in funding allocation",
      "Streamline partner management",
      "Track program outcomes effectively",
      "Automate compliance verification",
      "Enhance stakeholder communications"
    ]
  },
  {
    title: "Non-Profit Organizations",
    icon: HeartHandshake,
    benefits: [
      "Optimize grant management processes",
      "Enhance donor reporting capabilities",
      "Track program outcomes and impact",
      "Streamline sub-grant administration",
      "Improve financial accountability"
    ]
  },
  {
    title: "Educational Institutions",
    icon: GraduationCap,
    benefits: [
      "Manage research grants effectively",
      "Streamline collaborative partnerships",
      "Track project milestones and deliverables",
      "Ensure compliance with funding requirements",
      "Generate comprehensive reports"
    ]
  }
];

const ClientCard = ({ title, Icon, benefits }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300"
    >
      <div className="flex items-center gap-4 mb-6">
        <div className="p-3 rounded-lg bg-primary/10">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
      </div>
      
      <ul className="space-y-3">
        {benefits.map((benefit, index) => (
          <motion.li 
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-center gap-3"
          >
            <div className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
            <span className="text-gray-600">{benefit}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export default function ClientsSection() {
    const [showContact, setShowContact] = useState(false);
    const [showNotification, setShowNotification] = useState(false);

    const handleFormSubmit = () => {
        setShowContact(false);
        setShowNotification(true);
    };

    const handleCloseClick = () => {
        setShowNotification(false);
    };

  return (
    <section className="py-16 bg-gray-50">
        <SectionHeader text={' Who Can Benefit?'}/>
      <div className="max-w-7xl mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="font-medium max-w-3xl mx-auto">
            Our Sub-Delegation and Grants Solution is designed to serve various organizations that manage grants, partnerships, and development programs.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {clientTypes.map((client, index) => (
            <ClientCard
              key={index}
              title={client.title}
              Icon={client.icon}
              benefits={client.benefits}
            />
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-12 p-6 bg-white rounded-xl shadow-lg"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <FileText className="w-8 h-8 text-primary" />
              <div className="text-left">
                <h3 className="text-xl font-bold text-gray-800">Ready to Transform Your Grants Management?</h3>
                <p className="text-gray-600">Get started with our comprehensive Sub-Delegation and Grants Solution</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors duration-300 font-semibold" onClick={() => setShowContact(true)}>
              Request Demo
            </button>
          </div>
        </motion.div>
        {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit} />}
        {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
      </div>
    </section>
  );
}