"use client"
import React from 'react';
import { motion } from "framer-motion";
import { Scale, Briefcase, Users, FileText, Calculator, Shield, LineChart, Workflow } from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';

const featuresData = [
  {
    title: "Comprehensive Modules",
    description: "Specialized modules for conveyancing, litigation with court attendance memos, company registration, succession planning, and general file management. Each module is tailored to streamline specific legal processes and workflows.",
    icon: Briefcase
  },
  {
    title: "Centralized Case Management",
    description: "Store and manage all legal cases in a unified system with instant access to case histories, documents, and updates. Our centralized repository ensures efficient organization and quick retrieval of critical information.",
    icon: FileText
  },
  {
    title: "Client Portal Integration",
    description: "Empower clients with a dedicated portal to submit requests, track case status in real-time, and communicate securely with your legal team. Enhance client satisfaction through transparent and accessible service delivery.",
    icon: Users
  },
  {
    title: "Customizable Workflows",
    description: "Design and implement tailored processes for each legal service type. Easily assign roles, set responsibilities, and track deadlines while maintaining flexibility to adapt to your firm's specific requirements.",
    icon: Workflow
  },
  {
    title: "Efficient Billing System",
    description: "Automate invoice generation based on case activities, track payments, and maintain clear financial records. Streamline your billing process while ensuring accurate and timely client billing.",
    icon: Calculator
  },
  {
    title: "Advanced Security & Compliance",
    description: "Protect sensitive legal data with robust encryption and access controls. Ensure compliance with legal and data protection standards while maintaining the confidentiality of client information.",
    icon: Shield
  },
  {
    title: "Performance Analytics",
    description: "Generate comprehensive reports on case progress, billing efficiency, and client engagement. Leverage powerful insights to optimize operations and enhance client satisfaction through data-driven decision making.",
    icon: LineChart
  },
  {
    title: "Multi-Channel Accessibility",
    description: "Access and manage cases seamlessly across web applications, mobile platforms, and the client portal. Ensure continuous connectivity and efficient case management regardless of location or device.",
    icon: Scale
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
            Our Legal Management System provides comprehensive tools and features designed to streamline your legal operations and enhance client service delivery.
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