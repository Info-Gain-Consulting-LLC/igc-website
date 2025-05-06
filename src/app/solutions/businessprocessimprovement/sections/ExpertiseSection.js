"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import { ListFilter, Users, Activity, BadgeCheck, BarChart4, Building2, GraduationCap, Heart, ShoppingCart, PenTool } from 'lucide-react';

export default function ExpertiseSection() {
  const expertiseAreas = [
    {
      icon: Building2,
      title: "Government & Public Sector",
      description: "Streamlining administrative processes, enhancing service delivery, and improving operational efficiency in government agencies."
    },
    {
      icon: Heart,
      title: "Healthcare",
      description: "Optimizing patient care workflows, administrative processes, and resource allocation for improved healthcare delivery."
    },
    {
      icon: GraduationCap,
      title: "Education",
      description: "Enhancing administrative efficiency, improving student services, and optimizing resource management in educational institutions."
    },
    {
      icon: ShoppingCart,
      title: "Retail & E-commerce",
      description: "Streamlining supply chain operations, improving customer experience, and optimizing inventory management."
    },
    {
      icon: PenTool,
      title: "Financial Services",
      description: "Enhancing compliance processes, improving service delivery, and optimizing operational workflows in financial institutions."
    }
  ];

  const capabilities = [
    {
      icon: ListFilter,
      title: "Process Mapping & Documentation",
      description: "Comprehensive visualization and documentation of business processes to create a clear baseline understanding."
    },
    {
      icon: Users,
      title: "Stakeholder Analysis & Engagement",
      description: "Identification and strategic engagement of key stakeholders to ensure buy-in and successful implementation."
    },
    {
      icon: Activity,
      title: "Performance Measurement",
      description: "Development of KPIs and measurement frameworks to track improvements and demonstrate ROI."
    },
    {
      icon: BarChart4,
      title: "Data Analysis & Visualization",
      description: "Advanced analytics and visualization techniques to identify patterns, bottlenecks, and improvement opportunities."
    },
    {
      icon: BadgeCheck,
      title: "Change Management",
      description: "Structured approach to managing the people side of change to ensure successful adoption and sustainable improvement."
    }
  ];

  return (
    <section className="py-16 px-10 lg:px-20">
      <SectionHeader text="Our Expertise" />
      
      <div className="grid md:grid-cols-2 gap-10 mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-2xl font-bold text-primary mb-6">Industry Experience</h3>
          <p className="text-gray-700 mb-8">
            Our consultants bring extensive experience across diverse industries, allowing us to combine deep domain knowledge with best practices to deliver tailored process improvement solutions for your specific sector.
          </p>
          
          <div className="grid grid-cols-1 gap-6">
            {expertiseAreas.map((area, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-lg border-l-4 border-primary hover:bg-gray-50 transition-all"
              >
                <div className="p-2 bg-primary/10 rounded-lg">
                  <area.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{area.title}</h4>
                  <p className="text-gray-600 text-sm">{area.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-primary mb-6">Core Capabilities</h3>
          <p className="text-gray-700 mb-8">
            Our team brings a comprehensive skill set that enables us to address complex process challenges and deliver measurable improvements across your organization.
          </p>
          
          <div className="grid grid-cols-1 gap-6">
            {capabilities.map((capability, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex items-start gap-4 p-4 rounded-lg border-r-4 border-primary hover:bg-gray-50 transition-all"
              >
                <div className="p-2 bg-primary/10 rounded-lg">
                  <capability.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{capability.title}</h4>
                  <p className="text-gray-600 text-sm">{capability.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="bg-primary/5 p-8 rounded-xl border border-primary/20 text-center"
      >
        <h3 className="text-2xl font-bold text-primary mb-4">Our Consultants</h3>
        <p className="text-gray-700 max-w-4xl mx-auto">
          Info Gain&apos;s business process improvement consultants bring an average of 15+ years of industry experience, combining deep technical expertise with practical implementation knowledge. Our team includes certified professionals in Lean Six Sigma, Business Process Management (BPM), and Change Management, ensuring that you receive expert guidance throughout your transformation journey.
        </p>
      </motion.div>
    </section>
  );
}