"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import FeatureItem from '@/app/components/FeatureItem';
import Case from '@/app/assets/Case';
import Workflow from '@/app/assets/Workflow';
import Centralized from '@/app/assets/Centralized';
import Ict from '@/app/assets/Ict';
import CaseResolution from '@/app/assets/CaseResolution';
import Communication from '@/app/assets/Communication';
import Business from '@/app/assets/Business';
import Security from '@/app/assets/Security';

const featuresData = [
  {
    title: "Efficient Case Capture",
    description: "You can capture cases from multiple channels and sources, such as web forms, emails, letters, phone calls, social media, and more. You can also import cases from existing systems and databases.",
    component: Case
  },
  {
    title: "Flexible Workflow Management",
    description: "You can customize your case handling workflows to suit your specific needs and preferences. You can define the steps, roles, responsibilities, and deadlines for each case type and scenario.",
    component: Workflow
  },
  {
    title: "Centralized Case Repository",
    description: "You can store and access all your cases in one place, with a clear overview of their status, history, and details. You can also search, filter, and sort cases by various criteria.",
    component: Centralized
  },
  {
    title: "Automated Case Routing",
    description: "You can automate the routing of cases to the right department or person for resolution, based on predefined rules and criteria. You can also assign cases manually or reassign them as needed.",
    component: Ict
  },
  {
    title: "Collaborative Case Resolution",
    description: "You can work together with your team members on resolving cases, by sharing information, documents, notes, and feedback. You can also communicate with external stakeholders, such as customers, complainants, or regulators.",
    component: CaseResolution
  },
  {
    title: "Integrated Communication Tools",
    description: "You can integrate various communication tools with our solution, such as email, chat, SMS, voice calls, and more. You can also send automated notifications and reminders to keep everyone updated on the case progress.",
    component: Communication
  },
  {
    title: "Comprehensive Reporting and Analytics",
    description: "You can generate and view various reports and analytics on your case management performance, such as case volume, resolution time, satisfaction rate, quality score, and more. You can also identify areas for improvement and optimization.",
    component: Business
  },
  {
    title: "Security and Compliance",
    description: "You can ensure the security and compliance of your case data and processes, by using our robust security features and data encryption. You can also comply with relevant regulations and standards, such as GDPR, HIPAA, PCI DSS, etc.",
    component: Security
  }
];

export default function FeaturesSection() {
  const sectionVariants = {
    hidden:{
        opacity: 0,
    },
    visible:{
        opacity: 1,
        transition: {
            when: 'beforeChildren',
            staggerChildren:0.2,
        }
    }
  }
  
  return (
    <div className='flex flex-col text-center md:text-left'>
      <SectionHeader text={'Key features and benefits'}/>
      <motion.div
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"  
        className='grid grid-cols-1 md:grid-cols-2 items-center justify-center p-10 lg:px-20 md:gap-2'>
        {featuresData.map((feature, index) => (
          <FeatureItem 
            key={index}
            Component={feature.component} 
            title={feature.title}
            description={feature.description}
          />
        ))}
      </motion.div>
    </div>
  );
}
