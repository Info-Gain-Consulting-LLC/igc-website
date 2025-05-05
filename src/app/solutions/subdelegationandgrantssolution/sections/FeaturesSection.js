"use client"
import React from 'react';
import { motion } from "framer-motion";
import { FileText, Users, ClipboardList, BarChart4, Megaphone, MessageSquare, ShieldCheck, FileSearch } from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';

const featuresData = [
  {
    title: "Partner Management",
    description: "Comprehensive partner profiles with qualification data, performance history, and document repository. Efficiently register, vet, and communicate with potential partners through a secure interactive portal.",
    icon: Users
  },
  {
    title: "Proposal Management",
    description: "Streamlined creation, publication, and collection of calls for proposals (CFPs). Customizable templates, automated notifications, and structured response collection simplify the entire proposal process.",
    icon: FileText
  },
  {
    title: "Evaluation Framework",
    description: "Robust evaluation system with customizable criteria, multi-reviewer capabilities, and scoring mechanisms. Ensure transparent, consistent assessment of partner proposals with comprehensive review trails.",
    icon: ClipboardList
  },
  {
    title: "Contract Management",
    description: "End-to-end contract lifecycle management from award to closure. Automated contract generation, milestone tracking, amendment processing, and document management in a centralized system.",
    icon: FileSearch
  },
  {
    title: "Performance Monitoring",
    description: "Real-time monitoring of project performance against targets with KPI dashboards and reporting tools. Track deliverables, milestones, and outcomes throughout project implementation.",
    icon: BarChart4
  },
  {
    title: "Communication Portal",
    description: "Dedicated communication channels for partners, reviewers, and team members. Secure messaging, document sharing, and notification systems to maintain effective stakeholder engagement.",
    icon: MessageSquare
  },
  {
    title: "Compliance Management",
    description: "Built-in compliance frameworks to ensure adherence to donor requirements, regulations, and organizational policies. Automated checks and validation processes reduce compliance risks.",
    icon: ShieldCheck
  },
  {
    title: "Reporting & Analytics",
    description: "Comprehensive reporting tools for program performance, financial metrics, and outcome evaluation. Generate insights to inform decision-making and demonstrate impact to stakeholders.",
    icon: Megaphone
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
            Our Sub-Delegation and Grants Solution provides comprehensive tools designed to streamline your grant management processes and enhance partner collaboration.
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