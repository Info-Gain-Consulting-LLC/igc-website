"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import ModuleCard from '@/app/components/ModuleCard';
import { Computer, Phone, Mail, MessageSquare, Smartphone, FileText, ClipboardCheck, BarChart4, Briefcase, FileSignature, Users, Award } from 'lucide-react';

const moduleContent = [
    {
        id: 1,
        title: 'Bid Request Module',
        content: `<div> 
                    <p>The Bid Request Module streamlines the initiation of the procurement process. Key features include:</p>
                    <ul>
                        <li>Creation of structured bid requests aligned with procurement plans</li>
                        <li>Requirement specification templates for different procurement categories</li>
                        <li>Approval workflows with role-based permissions</li>
                        <li>Integration with budget and finance systems</li>
                        <li>Document management for supporting files and references</li>
                    </ul>
                    <p>The module ensures all bid requests are properly documented, approved, and aligned with organizational needs and budgets.</p>
                  </div>`,
        Component: FileText,
    },
    {
        id: 2,
        title: 'Bid Preparation Module',
        content: `<div>
                    <p>The Bid Preparation Module facilitates the creation and management of bid documents. Key features include:</p>
                    <ul>
                        <li>Customizable templates for RFPs, RFQs, and tenders</li>
                        <li>Collaborative editing capabilities for multi-stakeholder input</li>
                        <li>Version control and document history tracking</li>
                        <li>Automated inclusion of terms, conditions, and specifications</li>
                        <li>Multi-stage review and approval processes</li>
                    </ul>
                    <p>This module ensures bid documents are comprehensive, accurate, and compliant with organizational standards and regulations.</p>
                  </div>`,
        Component: ClipboardCheck,
    },
    {
        id: 3,
        title: 'Bid Publishing Module',
        content: `<div>
                    <p>The Bid Publishing Module manages the distribution of bid opportunities. Key features include:</p>
                    <ul>
                        <li>Automated posting to organizational portals and external platforms</li>
                        <li>Vendor notification based on qualification and category</li>
                        <li>Management of pre-bid meetings and site visits</li>
                        <li>Q&A facilitation for bidder clarifications</li>
                        <li>Addendum creation and distribution</li>
                    </ul>
                    <p>This module ensures transparent and efficient communication with potential bidders throughout the solicitation phase.</p>
                  </div>`,
        Component: BarChart4,
    },
    {
        id: 4,
        title: 'Bid Evaluation Module',
        content: `<div>
                    <p>The Bid Evaluation Module provides tools for comprehensive assessment of submissions. Key features include:</p>
                    <ul>
                        <li>Customizable evaluation criteria and scoring matrices</li>
                        <li>Preliminary qualification verification processes</li>
                        <li>Technical and financial assessment workflows</li>
                        <li>Multi-evaluator input with conflict resolution mechanisms</li>
                        <li>Comparative analysis tools and visualizations</li>
                    </ul>
                    <p>The module ensures objective, transparent evaluation of bids based on predefined criteria, supporting defensible award decisions.</p>
                  </div>`,
        Component: Award,
    },
    {
        id: 5,
        title: 'Contract Management Module',
        content: `<div>
                    <p>The Contract Management Module handles post-award activities. Key features include:</p>
                    <ul>
                        <li>Automated contract generation from bid data</li>
                        <li>Contract lifecycle tracking with milestone notifications</li>
                        <li>Amendment and change order processing</li>
                        <li>Performance monitoring and KPI tracking</li>
                        <li>Contract repository with advanced search capabilities</li>
                    </ul>
                    <p>This module ensures effective management of contractual relationships throughout the entire lifecycle, from award to closure.</p>
                  </div>`,
        Component: FileSignature,
    },
    {
        id: 6,
        title: 'Vendor Management Module',
        content: `<div>
                    <p>The Vendor Management Module maintains comprehensive supplier information. Key features include:</p>
                    <ul>
                        <li>Vendor registration and qualification processes</li>
                        <li>Performance rating and scorecards</li>
                        <li>Document management for certifications and credentials</li>
                        <li>Communication logs and interaction history</li>
                        <li>Categorization and capability matching</li>
                    </ul>
                    <p>The module promotes effective supplier relationships and informed selection decisions based on historical performance and qualifications.</p>
                  </div>`,
        Component: Users,
    }
];

export default function HowItWorksSection() {
  return (
    <div className='flex flex-col'>
        <SectionHeader text={'How it works'}/>
        <div className='px-10 lg:px-20 py-5 text-center'>
            <h2 className='text-xl text-primary font-bold p-2'>Procurement Process Management</h2>
            <p className='font-medium p-2'>Access your bid and contract management system through multiple channels:</p>
            <div className='flex flex-col md:flex-row gap-5 md:gap-10 justify-center items-center font-medium p-2'>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Computer className='h-6 w-6 stroke-primary'/>
                    <span>Web Portal</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Smartphone className='h-6 w-6 stroke-primary'/>
                    <span>Mobile App</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Mail className='h-6 w-6 stroke-primary'/>
                    <span>Email</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Phone className='h-6 w-6 stroke-primary'/>
                    <span>Phone</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <MessageSquare className='h-6 w-6 stroke-primary'/>
                    <span>Secure Messages</span>
                </motion.div>
            </div>
        </div>
        <motion.div 
            initial={{ opacity: 0, y:100 }}
            whileInView={{ opacity: 1, y:0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 xl:gap-20 py-10 px-10 lg:px-20'>
            {moduleContent.map((module, index) => (
                <ModuleCard 
                    key={index}
                    id={module.id}
                    title={module.title}
                    content={module.content}
                    Component={module.Component}
                />
            ))}
        </motion.div>
    </div>
  );
}