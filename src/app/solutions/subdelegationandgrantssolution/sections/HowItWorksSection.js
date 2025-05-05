"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import ModuleCard from '@/app/components/ModuleCard';
import { Computer, Phone, Mail, MessageSquare, Smartphone, FileText, Users, ClipboardList, BarChart4, HandShake, Award, FileCheck } from 'lucide-react';

const moduleContent = [
    {
        id: 1,
        title: 'Partner Engagement Module',
        content: `<div> 
                    <p>The Partner Engagement Module streamlines communication and collaboration with potential partners. Key features include:</p>
                    <ul>
                        <li>Partner registration and profile management</li>
                        <li>Qualification and vetting processes</li>
                        <li>Document submission and verification</li>
                        <li>Secure communication channels</li>
                        <li>Partner categorization and matching</li>
                    </ul>
                    <p>The module creates a comprehensive database of qualified partners, facilitating efficient outreach and engagement for grant opportunities.</p>
                  </div>`,
        Component: Users,
    },
    {
        id: 2,
        title: 'Call for Proposals Module',
        content: `<div>
                    <p>The Call for Proposals Module manages the creation and distribution of funding opportunities. Key features include:</p>
                    <ul>
                        <li>Customizable CFP templates and workflows</li>
                        <li>Multi-stage approval processes</li>
                        <li>Automated publication and notification</li>
                        <li>Q&A management for clarifications</li>
                        <li>Deadline management and extension handling</li>
                    </ul>
                    <p>This module ensures transparent and standardized processes for announcing funding opportunities and collecting structured responses from partners.</p>
                  </div>`,
        Component: FileText,
    },
    {
        id: 3,
        title: 'Proposal Evaluation Module',
        content: `<div>
                    <p>The Proposal Evaluation Module facilitates comprehensive assessment of submissions. Key features include:</p>
                    <ul>
                        <li>Customizable evaluation criteria and scoring templates</li>
                        <li>Multi-stage evaluation processes</li>
                        <li>Panel review coordination and consolidation</li>
                        <li>Comparative analysis tools</li>
                        <li>Decision documentation and justification</li>
                    </ul>
                    <p>This module ensures fair, transparent, and consistent evaluation of all proposals, supporting evidence-based selection decisions.</p>
                  </div>`,
        Component: ClipboardList,
    },
    {
        id: 4,
        title: 'Award Management Module',
        content: `<div>
                    <p>The Award Management Module handles the contracting and agreement processes. Key features include:</p>
                    <ul>
                        <li>Automated contract generation from proposal data</li>
                        <li>Negotiation tracking and documentation</li>
                        <li>Electronic signature capabilities</li>
                        <li>Contract repository and version control</li>
                        <li>Amendment and modification processing</li>
                    </ul>
                    <p>The module streamlines the transition from proposal selection to formal agreement, ensuring all terms and conditions are properly documented and accepted.</p>
                  </div>`,
        Component: Award,
    },
    {
        id: 5,
        title: 'Implementation Monitoring Module',
        content: `<div>
                    <p>The Implementation Monitoring Module tracks project execution and performance. Key features include:</p>
                    <ul>
                        <li>Milestone and deliverable tracking</li>
                        <li>Progress reporting workflows</li>
                        <li>Performance metric dashboards</li>
                        <li>Financial monitoring and budget tracking</li>
                        <li>Issue management and resolution</li>
                    </ul>
                    <p>This module provides real-time visibility into project implementation, enabling proactive management and timely interventions when needed.</p>
                  </div>`,
        Component: BarChart4,
    },
    {
        id: 6,
        title: 'Closeout and Evaluation Module',
        content: `<div>
                    <p>The Closeout and Evaluation Module manages the completion and assessment of grants. Key features include:</p>
                    <ul>
                        <li>Final report submission and approval</li>
                        <li>Financial reconciliation processes</li>
                        <li>Impact evaluation frameworks</li>
                        <li>Partner performance rating</li>
                        <li>Knowledge management and lessons learned</li>
                    </ul>
                    <p>The module ensures proper closure of grant activities while capturing valuable insights for future programming and partner selection.</p>
                  </div>`,
        Component: FileCheck,
    }
];

export default function HowItWorksSection() {
  return (
    <div className='flex flex-col'>
        <SectionHeader text={'How it works'}/>
        <div className='px-10 lg:px-20 py-5 text-center'>
            <h2 className='text-xl text-primary font-bold p-2'>Grant Management Process</h2>
            <p className='font-medium p-2'>Access your grants management system through multiple channels:</p>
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