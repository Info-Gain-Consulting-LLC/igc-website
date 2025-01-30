"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import ModuleCard from '@/app/components/ModuleCard';
import { Computer, Phone, Mail, MessageSquare, Smartphone, FileText, Truck, Receipt, Ship, Users, ClipboardCheck, PackageSearch } from 'lucide-react';

const moduleContent = [
    {
        id: 1,
        title: 'File Management Module',
        content: `<div> 
                    <p>The file management module streamlines the cargo handling process from initiation to completion. When a new client request is received, the system:</p>
                    <ul>
                        <li>Auto-generates unique file numbers</li>
                        <li>Records client and cargo details</li>
                        <li>Tracks documentation requirements</li>
                        <li>Monitors file status and progress</li>
                        <li>Maintains communication records</li>
                    </ul>
                    <p>The system handles 40-100 files monthly with efficient organization and tracking capabilities.</p>
                  </div>`,
        Component: FileText,
    },
    {
        id: 2,
        title: 'Shipping Line Module',
        content: `<div>
                    <p>The shipping module manages all aspects of shipping line interactions and cargo tracking. Key features include:</p>
                    <ul>
                        <li>Delivery order processing</li>
                        <li>Real-time cargo tracking</li>
                        <li>Shipping line documentation</li>
                        <li>Status updates management</li>
                        <li>Transit time monitoring</li>
                        <li>Arrival notifications</li>
                    </ul>
                    <p>The module ensures seamless coordination with major shipping lines like Maersk, MSC, and CMA CGM.</p>
                  </div>`,
        Component: Ship,
    },
    {
        id: 3,
        title: 'Documentation Module',
        content: `<div>
                    <p>This module handles all required documentation for customs clearance, including:</p>
                    <ul>
                        <li>Import Declaration Forms (IDF)</li>
                        <li>Bills of Lading management</li>
                        <li>KRA documentation preparation</li>
                        <li>Customs clearance tracking</li>
                        <li>Document storage and retrieval</li>
                    </ul>
                    <p>Automated workflows ensure timely submission and tracking of all required documents.</p>
                  </div>`,
        Component: ClipboardCheck,
    },
    {
        id: 4,
        title: 'Cargo Tracking Module',
        content: `<div>
                    <p>The cargo tracking module provides real-time visibility of shipments through various stages:</p>
                    <ul>
                        <li>Shipping status monitoring</li>
                        <li>Port arrival tracking</li>
                        <li>Customs clearance status</li>
                        <li>Delivery scheduling</li>
                        <li>Location updates</li>
                    </ul>
                    <p>The system ensures transparent and accurate tracking of cargo movement from origin to destination.</p>
                  </div>`,
        Component: PackageSearch,
    },
    {
        id: 5,
        title: 'Client Portal Module',
        content: `<div>
                    <p>This module manages client interactions and provides self-service capabilities:</p>
                    <ul>
                        <li>Real-time status updates</li>
                        <li>Document submission portal</li>
                        <li>Communication management</li>
                        <li>Service request handling</li>
                        <li>Progress tracking access</li>
                    </ul>
                    <p>The system maintains clear communication channels and provides clients with easy access to their shipment information.</p>
                  </div>`,
        Component: Users,
    },
    {
        id: 6,
        title: 'Billing Module',
        content: `<div>
                    <p>The billing module automates financial processes including:</p>
                    <ul>
                        <li>Invoice generation</li>
                        <li>Payment tracking</li>
                        <li>Aging report management</li>
                        <li>Financial reporting</li>
                        <li>Cost calculation</li>
                    </ul>
                    <p>The system ensures accurate billing and maintains detailed financial records for all services provided.</p>
                  </div>`,
        Component: Receipt,
    }
];

export default function HowItWorksSection() {
  return (
    <div className='flex flex-col'>
        <SectionHeader text={'How it works'}/>
        <div className='px-10 lg:px-20 py-5 text-center'>
            <h2 className='text-xl text-primary font-bold p-2'>Cargo Management Process</h2>
            <p className='font-medium p-2'>Access your clearing and forwarding management system through multiple channels:</p>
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