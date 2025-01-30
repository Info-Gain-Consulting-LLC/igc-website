"use client"
import React from 'react';
import { motion } from "framer-motion";
import { Truck, FileText, Users, ClipboardCheck, Calculator, Clock, LineChart, ShieldCheck } from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';

const featuresData = [
  {
    title: "Intelligent File Management",
    description: "Streamlined creation and tracking of cargo files with auto-generated unique identifiers. Efficiently manage client requests, cargo details, and documentation in a centralized system that handles 40-100 files monthly.",
    icon: FileText
  },
  {
    title: "Real-time Cargo Tracking",
    description: "Comprehensive tracking of cargo through all stages - from shipping to delivery. Monitor cargo status, shipping line updates, and delivery timelines with automated status updates and clear visibility of the entire process.",
    icon: Truck
  },
  {
    title: "Role-Based Access Control",
    description: "Secure, role-specific access for customer service, declarant officers, shipping team, accountants, operations staff, and directors. Each role has tailored permissions aligned with their responsibilities.",
    icon: Users
  },
  {
    title: "Documentation Management",
    description: "Efficient handling of all required documentation including Import Declaration Forms, Bills of Lading, and KRA clearance certificates. Track document submission status and approvals in real-time.",
    icon: ClipboardCheck
  },
  {
    title: "Automated Invoicing System",
    description: "Seamless generation and tracking of invoices with automatic status updates. Monitor payment statuses, track aging invoices, and maintain comprehensive financial records for all transactions.",
    icon: Calculator
  },
  {
    title: "SLA Monitoring",
    description: "Built-in monitoring of Service Level Agreements with 24-hour response time tracking. Automated alerts and reminders ensure timely updates to clients and maintain service quality standards.",
    icon: Clock
  },
  {
    title: "Comprehensive Analytics",
    description: "Detailed reporting on file statuses, cargo tracking, invoice aging, and operational performance. Generate insights on daily, weekly, and monthly operations for data-driven decision making.",
    icon: LineChart
  },
  {
    title: "Compliance Management",
    description: "Ensure adherence to KRA requirements and shipping regulations. Track and verify all necessary documentation and approvals while maintaining secure records of all transactions.",
    icon: ShieldCheck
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
            Our Clearing and Forwarding Management System provides comprehensive tools designed to streamline cargo handling, automate documentation, and enhance operational efficiency.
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