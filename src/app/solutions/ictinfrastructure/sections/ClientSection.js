"use client"
import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Building2, GraduationCap, Hospital, Landmark, Heart, Server } from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';
import ContactUs from '@/app/components/ContactUs';
import MessageNotification from '@/app/components/MessageNotification';

const clientTypes = [
  {
    title: "Government Organizations",
    icon: Landmark,
    benefits: [
      "Secure and reliable data center solutions",
      "Disaster recovery planning for continuity of services",
      "Advanced network infrastructure for public service delivery",
      "Scalable storage solutions for growing data needs",
      "Compliance with regulatory security requirements"
    ]
  },
  {
    title: "Educational Institutions",
    icon: GraduationCap,
    benefits: [
      "Robust IT infrastructure for academic operations",
      "High-performance computing for research activities",
      "Secure data storage for student and institutional records",
      "Reliable network solutions for campus-wide connectivity",
      "Scalable systems to accommodate growing student populations"
    ]
  },
  {
    title: "Healthcare Organizations",
    icon: Hospital,
    benefits: [
      "HIPAA-compliant data storage and management",
      "High-availability systems for critical healthcare applications",
      "Secure network infrastructure for patient data protection",
      "Disaster recovery solutions for medical record preservation",
      "Advanced equipment installation for specialized medical systems"
    ]
  },
  {
    title: "Enterprise Businesses",
    icon: Building2,
    benefits: [
      "Customized data center solutions for business operations",
      "Scalable infrastructure for growing business needs",
      "Business continuity planning and implementation",
      "Secure network architecture for sensitive corporate data",
      "Performance optimization for mission-critical applications"
    ]
  },
  {
    title: "Non-Profit Organizations",
    icon: Heart,
    benefits: [
      "Cost-effective infrastructure solutions",
      "Secure data management for donor information",
      "Reliable systems for program delivery and tracking",
      "Disaster recovery planning for operational continuity",
      "Scalable solutions that grow with organizational needs"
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
            Our ICT Infrastructure Solutions are designed to serve various organizations,
            providing tailored solutions for their specific technological needs and challenges.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clientTypes.slice(0, 3).map((client, index) => (
            <ClientCard
              key={index}
              title={client.title}
              Icon={client.icon}
              benefits={client.benefits}
            />
          ))}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 md:mx-auto md:max-w-4xl">
          {clientTypes.slice(3, 5).map((client, index) => (
            <ClientCard
              key={index + 3}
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
              <Server className="w-8 h-8 text-primary" />
              <div className="text-left">
                <h3 className="text-xl font-bold text-gray-800">Ready to Transform Your IT Infrastructure?</h3>
                <p className="text-gray-600">Get started with our comprehensive ICT infrastructure solutions</p>
              </div>
            </div>
            <button className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors duration-300 font-semibold" onClick={() => setShowContact(true)}>
              Request Consultation
            </button>
          </div>
        </motion.div>
        {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit} />}
        {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
      </div>
    </section>
  );
}