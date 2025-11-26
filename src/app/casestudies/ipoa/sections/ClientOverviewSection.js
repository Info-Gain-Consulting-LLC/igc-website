"use client"
import ClientOverview from '@/app/assets/IPOA/ClientOverview'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import { delay, motion } from "framer-motion"
import Link from 'next/link'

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
                duration:1.5,
                delay: 0.2,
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
            whileInView="visible"
            className='flex flex-col md:w-1/2 gap-5 p-10'
        >
            <p><span className='font-bold'>Client: </span><Link className='hover:font-medium hover:text-black' href={'https://www.ipoa.go.ke/'}>Independent Policing Oversight Authority (IPOA)</Link></p>
            <p><span className='font-bold'>Mandate: </span>Oversight in police work and activities</p>
            <p><span className='font-bold'>Contracting Agency: </span><Link className='hover:font-medium hover:text-black' href={'https://www.state.gov/bureaus-offices/under-secretary-for-civilian-security-democracy-and-human-rights/bureau-of-international-narcotics-and-law-enforcement-affairs/'}>US State Department, Bureau of International Narcotics and Law Enforcement Affairs (INL)</Link></p>
            <span className='font-bold'>Services: </span>
            <ul className='list-disc list-inside'>
                <li><Link className='hover:font-medium hover:text-black' href={'/solutions/casemanagementsolution'}>Case Management System</Link></li>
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
