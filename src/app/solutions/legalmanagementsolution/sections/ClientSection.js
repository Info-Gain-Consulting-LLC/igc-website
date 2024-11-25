"use client"
import Business from '@/app/assets/Business';
import Organization from '@/app/assets/Organization';
import Phone from '@/app/assets/Phone';
import ItemTab from '@/app/components/ItemTab';
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"
import Whistleblower from '@/app/assets/Whistleblower';

const benefitItems = [
    {
        title: "Government Agencies",
        description: `From government agencies focused on law enforcement to whistleblowers in institutions, the case management system serves the need to enhance accountability and transparency. 
                      Government Institutions that use case management include – Police Oversight Institutions, Anti-corruption, Judiciary, Auditor-General, National Police, and other law enforcement agencies`,
        Component: Organization
    },
    {
        title: "Whistleblowing",
        description: "The case management system supports whistleblowing initiatives within institutions, ensuring secure and anonymous reporting mechanisms to foster accountability and transparency.",
        Component: Whistleblower
    },
    {
        title: "Customer Service Centers",
        description: "You can capture cases from multiple channels and sources, such as web forms, emails, letters, phone calls, social media, and more. You can also import cases from existing systems and databases.",
        Component: Phone
    },
];

export default function ClientSection() {
  return (
    <div className='flex flex-col py-5'>
        <div>
            <SectionHeader className={'text-center md:text-left'} text={'Who Can Benefit from Our Solution?'}/> 
            <p className='text-center font-semibold p-5'>Our Case Management Solution is suitable for any organization or institution that needs to handle cases from various sources and scenarios. Some of the sectors that can benefit from our solution are:</p>
        </div>
        <motion.div 
            initial={{ opacity: 0 ,y:100 }}
            whileInView={{ opacity: 1, y:0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className='grid grid-cols-1 md:grid-cols-2 gap-10 py-5 px-10 lg:px-20'>
            {benefitItems.map((item, index) => (
                <ItemTab
                    key={index}
                    Component={item.Component}
                    title={item.title}
                    description={item.description}
                    />
            ))}
        </motion.div>
    </div>
  )
}
