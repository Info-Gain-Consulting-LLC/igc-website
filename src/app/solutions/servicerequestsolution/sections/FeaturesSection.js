"use client"
import Business from '@/app/assets/Business'
import Computer from '@/app/assets/Computer'
import Mobile from '@/app/assets/Mobile'
import ModuleCard from '@/app/components/ModuleCard'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Workflow from '@/app/assets/Workflow'
import { BookText } from 'lucide-react'

const moduleContent = [
    {
        id: 1,
        title: 'Customizable Service Apps',
        content: `<div> 
                    <p>Users can easily create custom service apps tailored to their specific needs using PowerApps. These apps can be designed to streamline processes such as ticket management, request tracking, and service delivery.</p> 
                  </div>`,
        Component: Mobile,
    },
    {
        id: 2,
        title: ' Automated Workflows',
        content: `<div>
                    <p>Power Automate enables the automation of routine tasks and workflows, reducing manual intervention and accelerating service delivery. Users can automate approval processes, notifications, and data updates to ensure smooth operations.</p>
                  </div>`,
        Component: Workflow,
    },
    {
        id: 3,
        title: 'Integrated Knowledge Base',
        content: `<div>
                    <p>SharePoint integration allows users to access a centralized knowledge base containing articles, guides, and FAQs to facilitate self-service and troubleshooting. This helps to reduce support ticket volumes and empowers users to find solutions independently</p>
                  </div>`,
        Component: BookText,
    },
    {
        id: 4,
        title: 'Public-Facing Portal',
        content: `<div>
                    <p>The solution includes a public-facing portal where customers, partners, or external stakeholders can submit service requests, track their status, and access relevant information. This enhances transparency and collaboration while providing a seamless experience for external users.</p>
                  </div>`,
        Component: Computer,
    },
    {
        id: 5,
        title: ' Analytics and Reporting',
        content: `<div>
                    <p>Built-in analytics and reporting capabilities provide valuable insights into service performance, user satisfaction, and operational efficiency. Users can gain actionable intelligence to identify trends, optimize processes, and make data-driven decisions.</p>
                  </div>`,
        Component: Business,
    },
];

export default function FeaturesSection() {
  return (
    <div className='flex flex-col'>
        <SectionHeader text={'Key Features and Functionality'}/>
        <motion.div 
            initial={{ opacity: 0 ,y:100 }}
            whileInView={{ opacity: 1, y:0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 xl:gap-20 py-10 px-10 lg:px-20'>
            {moduleContent.map((module, index) => (
                    <ModuleCard 
                        key={index}
                        id={module.id}
                        title={module.title}
                        content={module.content}
                        Component={module.Component}
                    />
                ))
            }
        </motion.div>
    </div>
  )
}
