"use client"
import ClientOverview from '@/app/assets/IPOA/ClientOverview'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { motion } from "framer-motion"

export default function ClientOverviewSection() {
    const sectionVariants = {
        hidden:{
            opacity: 0,
            y: '-100px',
        },
        visible:{
            opacity: 1,
            y:0,
            transition: {
                when: 'beforeChildren',
                staggerChildren:0.2,
            }
        }
    }
  return (
    <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10'>
        <div className='flex flex-col h-full md:w-1/2'>
            <SectionHeader text={'Client Overview'} className={'text-white'}/>
            <ClientOverview />
        </div>
        <motion.div 
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            className='flex flex-col md:w-1/2 gap-5 p-10'
        >
            <p><span className='font-bold'>Client: </span>Independent Policing Oversight Authority (IPOA)</p>
            <p><span className='font-bold'>Mandate: </span>Oversight in police work and activities</p>
            <p><span className='font-bold'>Contracting Agency: </span>US State Department, Bureau of International Narcotics and Law Enforcement Affairs (INL)</p>
            <span className='font-bold'>Services: </span>
            <ul className='list-disc list-inside'>
                <li>Case Management System</li>
                <li>Enterprise Resource Planning System (ERP)</li>
                <li>Customer Relationship Management System (CRM)</li>
                <li>Business Intelligence (BI)</li>
                <li>Call Center and IP Telephony Setup</li>
                <li>Data Center and Disaster Recovery Site Build</li>
                <li>Document Management System</li>
            </ul>
        </motion.div>
    </div>
  )
}
