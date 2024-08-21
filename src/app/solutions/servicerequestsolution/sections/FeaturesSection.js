"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import FeatureItem from '@/app/components/FeatureItem';
import { Blend, CircleCheckBig, HandCoins } from 'lucide-react';
import Workflow from '@/app/assets/Workflow';

const featuresData = [
  {
    title: "Streamlined Process",
    description: "By simplifying and automating the service request process, our solution reduces manual effort and streamlines workflows. This saves time and resources for both requestors and service providers.",
    component: Workflow
  },
  {
    title: "Improved Transparency",
    description: "By providing requestors with visibility into their request status throughout the process, our solution enhances transparency and trust. This also helps avoid confusion and miscommunication between requestors and service providers.",
    component: Blend
  },
  {
    title: "Efficient Resource Allocation",
    description: "By assigning requests to the appropriate personnel based on their expertise and availability, our solution optimizes resource allocation and ensures quality service delivery. This also helps avoid delays and bottlenecks in the process.",
    component: HandCoins
  },
  {
    title: "Enhanced Accountability",
    description: "By maintaining an audit trail of request approvals and actions taken, our solution facilitates accountability and trackability to ensure compliance with organizational policies and regulations.",
    component: CircleCheckBig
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
