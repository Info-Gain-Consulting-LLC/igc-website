"use client"
import React from 'react';
import { motion } from "framer-motion";
import { 
  SearchX, 
  FileX, 
  Users, 
  MessageSquare, 
  DollarSign,
  Truck, 
  FileText, 
  ClipboardCheck, 
  Calculator, 
  Clock, 
  MessageCircle,
  Target,
  Shield,
  TrendingUp,
  Eye,
  SmilePlus,
  Coins
} from 'lucide-react';
import SectionHeader from '@/app/components/SectionHeader';

const strugglesData = [
  {
    title: "Lack of real-time tracking of consignments",
    icon: SearchX
  },
  {
    title: "Manual, error-prone documentation",
    icon: FileX
  },
  {
    title: "Disorganized workflows and team coordination",
    icon: Users
  },
  {
    title: "Poor client communication",
    icon: MessageSquare
  },
  {
    title: "Delays in invoicing and revenue leakage",
    icon: DollarSign
  }
];

const featuresData = [
  {
    title: "Real-time consignment tracking with status updates",
    description: "Monitor cargo through all stages with automated status updates and complete visibility from origin to destination.",
    icon: Truck
  },
  {
    title: "Auto-generated documentation and digital filing",
    description: "Eliminate manual paperwork with automated document generation, digital filing, and secure repository management.",
    icon: FileText
  },
  {
    title: "Task assignments with progress tracking",
    description: "Streamline team coordination with clear task assignments, progress monitoring, and workflow optimization.",
    icon: ClipboardCheck
  },
  {
    title: "Client portal with automated SMS/email updates",
    description: "Keep clients informed with automated notifications, real-time updates, and dedicated client communication portal.",
    icon: MessageCircle
  },
  {
    title: "Automated invoicing with cost tracking and reports",
    description: "Accelerate billing processes with automated invoice generation, comprehensive cost tracking, and detailed financial reports.",
    icon: Calculator
  }
];

const benefitsData = [
  {
    title: "Save hours of manual work",
    icon: Clock
  },
  {
    title: "Improve accuracy and compliance",
    icon: Shield
  },
  {
    title: "Enhance client satisfaction with better communication",
    icon: SmilePlus
  },
  {
    title: "Boost profitability through faster, more accurate billing",
    icon: Coins
  },
  {
    title: "Gain full control and visibility over your operations",
    icon: Eye
  }
];

const StruggleItem = ({ title, Icon }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-sm border border-red-100 hover:shadow-md transition-all duration-300"
    >
      <div className="p-3 rounded-lg bg-red-50 text-red-500 flex-shrink-0">
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-gray-700 font-medium flex-1">{title}</p>
    </motion.div>
  );
};

const FeatureItem = ({ Icon, title, description }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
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

const BenefitItem = ({ title, Icon }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center space-x-4 p-6 bg-white rounded-xl shadow-sm border border-green-100 hover:shadow-md transition-all duration-300"
    >
      <div className="p-3 rounded-lg bg-green-50 text-green-600 flex-shrink-0">
        <Icon className="w-6 h-6" />
      </div>
      <p className="text-gray-700 font-medium flex-1">{title}</p>
    </motion.div>
  );
};

export default function FeaturesSection() {
  return (
    <section className="py-10">
      <div className="mx-auto">
        
        {/* Struggles Section */}
        <div className="text-center mb-12">
          <SectionHeader text={'The 5 Common Struggles of Clearing Agents'} />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="px-10 lg:px-20 font-medium"
          >
            We understand the daily challenges that clearing agents face in managing their operations
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 px-10 lg:px-20 gap-6 mb-16">
          {strugglesData.map((struggle, index) => (
            <StruggleItem
              key={index}
              Icon={struggle.icon}
              title={struggle.title}
            />
          ))}
        </div>

        {/* Solution Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 px-10 lg:px-20"
        >
          <div className='bg-white p-8 rounded-2xl shadow-sm'>
          <div className="flex justify-center mb-4">
            <div className="p-4 rounded-full bg-primary/10">
              <Target className="w-8 h-8 text-primary" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            A Centralized Platform to Solve It All
          </h2>
          <p className="font-medium leading-relaxed">
            Our system is built to directly address these issues. We give you a centralized platform to manage consignments, 
            automate paperwork, track progress in real-time, coordinate teams, and communicate with clients — all in one place.
          </p>
          </div>
        </motion.div>

        {/* Features Section */}
        <div className="text-center mb-12">
          <SectionHeader text={'Powerful Features That Drive Efficiency'} />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="px-10 lg:px-20 font-medium"
          >
            Our comprehensive solution provides all the tools you need to transform your clearing and forwarding operations
          </motion.p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 px-10 lg:px-20 gap-6 mb-16">
          {featuresData.map((feature, index) => (
            <FeatureItem
              key={index}
              Icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>

        {/* Benefits Section */}
        <div className="text-center mb-12">
          <SectionHeader text={'What You Gain'} />
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="px-10 lg:px-20 font-medium"
          >
            Transform your business with measurable improvements across all areas of operation
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 px-10 lg:px-20 gap-6 mb-16">
          {benefitsData.map((benefit, index) => (
            <BenefitItem
              key={index}
              Icon={benefit.icon}
              title={benefit.title}
            />
          ))}
        </div>
      </div>
    </section>
  );
}