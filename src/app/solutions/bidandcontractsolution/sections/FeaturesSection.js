"use client"
import React from 'react';
import { motion } from "framer-motion";
import { FileText, BarChart4, Layers, ShieldCheck, Workflow, Users, Clock, Briefcase } from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';

const featuresData = [
  {
    title: "Customizable Bid Proposals",
    description: "Create tailored bid proposals effortlessly with customizable templates and AI-powered features, ensuring each submission is perfectly adapted to your specific requirements and preferences.",
    icon: FileText
  },
  {
    title: "Comprehensive Bid Analysis",
    description: "Utilize intuitive dashboards and detailed reports to compare and analyze bids effectively, empowering your team to make informed decisions based on clear visual representations and key metrics.",
    icon: BarChart4
  },
  {
    title: "Seamless Integration",
    description: "Integrate effortlessly with existing systems to smoothly convert awarded bids into contracts, streamlining your procurement processes and ensuring data consistency across platforms.",
    icon: Layers
  },
  {
    title: "Compliance & Security",
    description: "Ensure adherence to compliance standards and robust governance with Azure security capabilities and Power Platform Center for Enablement, safeguarding data security and integrity.",
    icon: ShieldCheck
  },
  {
    title: "Automated Workflows",
    description: "Implement end-to-end procurement workflows from bid request to award, reducing manual intervention and accelerating processes while maintaining quality and consistency throughout.",
    icon: Workflow
  },
  {
    title: "Vendor Management",
    description: "Maintain comprehensive vendor profiles with performance ratings, communication history, and qualification documents, enabling better supplier relationships and informed selection decisions.",
    icon: Users
  },
  {
    title: "Contract Lifecycle Management",
    description: "Monitor contract milestones, renewal dates, and performance metrics while maintaining a secure repository of all contract documents with version control and audit trails.",
    icon: Clock
  },
  {
    title: "Multi-Channel Access",
    description: "Access and manage your procurement processes across desktop and mobile platforms with a responsive interface that ensures productivity regardless of location or device.",
    icon: Briefcase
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
            Our Bid and Contract Management Solution provides comprehensive tools and features designed to streamline your procurement processes and enhance operational efficiency.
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