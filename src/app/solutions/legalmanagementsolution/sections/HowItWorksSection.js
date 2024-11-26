"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import ModuleCard from '@/app/components/ModuleCard';
import { Computer, Phone, Mail, MessageSquare, Smartphone, FileText, Scale, Receipt, Folders, UsersRound, ClipboardCheck } from 'lucide-react';

const moduleContent = [
    {
        id: 1,
        title: 'Conveyancing Module',
        content: `<div> 
                    <p>The conveyancing module streamlines property transactions through structured workflows. When a new property transaction is initiated, the system automatically generates a reference number and creates a dedicated case file. The module handles all aspects of property transactions including:</p>
                    <ul>
                        <li>Document preparation and management</li>
                        <li>Title searches and verification</li>
                        <li>Contract reviews and amendments</li>
                        <li>Settlement scheduling and tracking</li>
                        <li>Client communication and updates</li>
                    </ul>
                    <p>The system tracks all deadlines, manages correspondence, and ensures compliance with legal requirements throughout the conveyancing process.</p>
                  </div>`,
        Component: FileText,
    },
    {
        id: 2,
        title: 'Litigation Module',
        content: `<div>
                    <p>The litigation module is designed to manage all aspects of court cases effectively. It includes the Court Attendance Memo feature for streamlined court scheduling and reporting. Key features include:</p>
                    <ul>
                        <li>Case filing and tracking</li>
                        <li>Court calendar management</li>
                        <li>Document preparation and filing</li>
                        <li>Evidence management</li>
                        <li>Court attendance scheduling</li>
                        <li>Proceeding documentation</li>
                    </ul>
                    <p>The module maintains a complete audit trail of all case activities and ensures timely follow-up on court matters.</p>
                  </div>`,
        Component: Scale,
    },
    {
        id: 3,
        title: 'Company Registration Module',
        content: `<div>
                    <p>This module simplifies the business incorporation process and related documentation. The system manages:</p>
                    <ul>
                        <li>Company incorporation applications</li>
                        <li>Statutory document preparation</li>
                        <li>Regulatory compliance checks</li>
                        <li>Filing and registration tracking</li>
                        <li>Annual return reminders</li>
                    </ul>
                    <p>Automated workflows ensure all necessary steps are completed in the correct order and within required timeframes.</p>
                  </div>`,
        Component: ClipboardCheck,
    },
    {
        id: 4,
        title: 'Succession Module',
        content: `<div>
                    <p>The succession module handles estate planning and administration efficiently. It manages:</p>
                    <ul>
                        <li>Will drafting and storage</li>
                        <li>Estate inventory management</li>
                        <li>Beneficiary communication</li>
                        <li>Probate application tracking</li>
                        <li>Asset distribution monitoring</li>
                    </ul>
                    <p>The system ensures proper documentation and compliance with succession laws while maintaining sensitive family information securely.</p>
                  </div>`,
        Component: UsersRound,
    },
    {
        id: 5,
        title: 'General Files Module',
        content: `<div>
                    <p>This module manages various legal matters that fall outside the specialized modules. It handles:</p>
                    <ul>
                        <li>General legal consultations</li>
                        <li>Contract reviews and drafting</li>
                        <li>Legal opinions and advice</li>
                        <li>Miscellaneous legal services</li>
                    </ul>
                    <p>The system maintains organized records of all client interactions and ensures proper follow-up on all matters.</p>
                  </div>`,
        Component: Folders,
    },
    {
        id: 6,
        title: 'Billing Module',
        content: `<div>
                    <p>The billing module automates financial management processes including:</p>
                    <ul>
                        <li>Time tracking and recording</li>
                        <li>Invoice generation and management</li>
                        <li>Payment tracking and reconciliation</li>
                        <li>Financial reporting</li>
                        <li>Trust account management</li>
                    </ul>
                    <p>The system ensures accurate billing and maintains detailed financial records for all legal services provided.</p>
                  </div>`,
        Component: Receipt,
    }
];

export default function HowItWorksSection() {
  return (
    <div className='flex flex-col'>
        <SectionHeader text={'How it works'}/>
        <div className='px-10 lg:px-20 py-5 text-center'>
            <h2 className='text-xl text-primary font-bold p-2'>Legal Case Management Process</h2>
            <p className='font-medium p-2'>Access your legal management system through multiple channels:</p>
            <div className='flex flex-col md:flex-row gap-5 md:gap-10 justify-center items-center font-medium p-2'>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Computer className='h-6 w-6 stroke-primary'/>
                    <span>Client Portal</span>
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