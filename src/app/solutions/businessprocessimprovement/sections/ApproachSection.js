"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import { LineChart, ArrowUpCircle, Microscope, LightbulbIcon } from 'lucide-react';
import Image from 'next/image';
import approachImage from '../../../../../public/Images/bpi.png';

export default function ApproachSection() {
  const approachSteps = [
    {
      icon: Microscope,
      title: "Analyze",
      description: "We conduct a thorough analysis of your existing processes, identifying pain points, bottlenecks, and areas for improvement through stakeholder interviews, process observation, and data analysis."
    },
    {
      icon: LightbulbIcon,
      title: "Redesign",
      description: "Our consultants work with your team to redesign key processes, eliminating redundancies, streamlining workflows, and incorporating industry best practices tailored to your organization's unique needs."
    },
    {
      icon: LineChart,
      title: "Implement",
      description: "We guide you through implementing the optimized processes with comprehensive change management, training, and support to ensure smooth transition and adoption across your organization."
    },
    {
      icon: ArrowUpCircle,
      title: "Measure",
      description: "Using clearly defined KPIs aligned with your business objectives, we help you measure the impact of process improvements, enabling data-driven decision making and continuous optimization."
    }
  ];

  return (
    <section className="py-16 px-10 lg:px-20">
      <SectionHeader text="Our Approach" />
      
      <div className="grid md:grid-cols-2 gap-10 mt-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center"
        >
          <h3 className="text-2xl font-bold text-primary mb-5">Process Optimization Excellence</h3>
          <p className="text-gray-700 mb-6">
            At Info Gain Consulting, we take a comprehensive, data-driven approach to business process improvement. Our methodology combines strategic analysis, industry best practices, and innovative solutions to transform your operations and drive sustainable growth.
          </p>
          <p className="text-gray-700 mb-6">
            Our consultants work closely with your team to understand your unique challenges, objectives, and organizational culture. This collaborative approach ensures that our recommendations are not only technically sound but also aligned with your strategic goals and implementation capabilities.
          </p>
          <p className="text-gray-700">
            We believe in delivering practical solutions that provide immediate value while building a foundation for long-term improvement. Our focus is on creating measurable results that directly impact your bottom line and enhance customer satisfaction.
          </p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative h-[400px] rounded-xl overflow-hidden shadow-xl"
        >
          <Image
            src={approachImage}
            alt="Business Process Consulting Team"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/10"></div>
        </motion.div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
        {approachSteps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all border-t-4 border-primary"
          >
            <div className="flex justify-center mb-4">
              <step.icon className="w-12 h-12 text-primary" />
            </div>
            <h4 className="text-xl font-bold text-center text-gray-800 mb-3">{step.title}</h4>
            <p className="text-gray-600 text-center">{step.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}