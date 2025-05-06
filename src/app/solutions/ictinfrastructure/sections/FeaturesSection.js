"use client"
import React from 'react';
import { motion } from "framer-motion";
import { Server, CloudCog, Shield, Workflow, Database, Cpu, Network, Power } from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';

const featuresData = [
  {
    title: "Data Center Design & Implementation",
    description: "Custom design and implementation of enterprise-grade data centers tailored to your organization's specific needs, ensuring optimal performance and scalability.",
    icon: Server
  },
  {
    title: "Disaster Recovery Solutions",
    description: "Comprehensive disaster recovery planning and implementation, including backup systems, redundant infrastructure, and recovery protocols to ensure business continuity.",
    icon: CloudCog
  },
  {
    title: "Equipment Installation & Configuration",
    description: "Expert installation and configuration of servers, storage solutions, networking equipment, and specialized hardware to create a robust IT ecosystem.",
    icon: Cpu
  },
  {
    title: "Network Infrastructure Setup",
    description: "Design and implementation of secure, high-performance network infrastructure with advanced routing, switching, and wireless capabilities for seamless connectivity.",
    icon: Network
  },
  {
    title: "Security Systems Implementation",
    description: "Deployment of comprehensive security measures including firewalls, intrusion detection systems, and access control mechanisms to protect your critical infrastructure.",
    icon: Shield
  },
  {
    title: "Power & Cooling Solutions",
    description: "Implementation of efficient power distribution and cooling systems to ensure optimal performance and reliability of your ICT infrastructure.",
    icon: Power
  },
  {
    title: "Database Systems Configuration",
    description: "Setup and optimization of database systems with high-availability configurations, ensuring data integrity, security, and performance.",
    icon: Database
  },
  {
    title: "Infrastructure Assessment & Optimization",
    description: "Comprehensive assessment of existing infrastructure with detailed recommendations for optimization, upgrades, and improvements to enhance performance and reliability.",
    icon: Workflow
  }
];

const FeatureItem = ({ Icon, title, description }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col p-6 hover:bg-gray-50 rounded-xl transition-all duration-300"
    >
      <div className="flex items-start space-x-4">
        <div className="p-3 rounded-lg bg-primary/10 text-primary">
          <Icon className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-primary mb-2">{title}</h3>
          <p className="text-gray-600 leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default function FeaturesSection() {
  return (
    <section className="py-10">
      <SectionHeader text={'Key features and benefits'}/>
      <div className="px-10 mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-5"
        >
          <p className="font-medium mx-auto">
            Our ICT Infrastructure Solutions provide comprehensive services designed to create robust, secure, and scalable technological foundations for your organization.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {featuresData.map((feature, index) => (
            <FeatureItem
              key={index}
              Icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}