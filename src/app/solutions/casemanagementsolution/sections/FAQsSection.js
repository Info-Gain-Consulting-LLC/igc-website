import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
      question: 'What is the Case Management System?',
      answer: 'It is a digital solution that automates the process of receiving, capturing, and processing complaints until resolution.',
    },
    {
      question: 'Who uses the Case Management System?',
      answer: 'It is used by government agencies like Police Oversight Institutions, Anti-corruption bodies, Judiciary, Auditor-General, National Police, other law enforcement agencies, and whistleblowers.',
    },
    {
      question: 'How are complaints captured and processed?',
      answer: 'Complaints can be lodged via web portal, mobile app, email, phone, SMS, and USSD. The system prioritizes and assigns complaints to officers, tracks investigations, manages legal processes, and supports continuous monitoring and inspections.',
    },
    {
      question: 'What is the role of the Counselling Module?',
      answer: 'The module provides confidential support for mental and emotional well-being, handling requests from staff or associated individuals through a structured counselling process.',
    },
    {
      question: 'How does Performance, Monitoring, and Evaluation work?',
      answer: 'Employees create annual workplans divided into quarters. The system tracks progress, calculates completion percentages, and generates comprehensive reports to assess departmental and individual performance.',
    },
    {
      question: 'What features does the system offer for Records Management and Reporting?',
      answer: 'The system handles storage, retrieval, and disposition of case records, supports ICT help desk tickets, manages significant documents securely, and provides detailed reports and dashboards for case analysis and performance metrics.',
    },
  ];  
  
  return (
    <div className='py-10'>
      <SectionHeader text={'FAQs'}/>
      <div className='px-10 lg:px-20'>
        <FAQ items={faqItems} />
      </div>
    </div>
  )
}
