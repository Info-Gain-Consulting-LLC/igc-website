import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
      question: 'What is the Clearing and Forwarding Management System?',
      answer: 'The Clearing and Forwarding Management System is a comprehensive platform designed to automate and streamline cargo handling processes. It includes specialized modules for file management, shipping line coordination, documentation handling, cargo tracking, and integrated billing features.',
    },
    {
      question: 'What types of organizations can benefit from this system?',
      answer: 'Our system is designed for clearing and forwarding companies, shipping lines, and importers/exporters. It\'s particularly valuable for organizations handling multiple shipments, managing customs clearance, and coordinating with various stakeholders in the logistics chain.',
    },
    {
      question: 'How does the cargo tracking feature work?',
      answer: 'The cargo tracking feature provides real-time updates on shipment status from origin to destination. It tracks various stages including shipping, transit, port arrival, customs clearance, and final delivery, ensuring complete visibility throughout the cargo journey.',
    },
    {
      question: 'What documentation management features are included?',
      answer: 'The system handles all clearing and forwarding documentation including Import Declaration Forms, Bills of Lading, and KRA clearance certificates. It manages document submission, tracks approval status, and maintains a secure repository of all cargo-related documentation.',
    },
    {
      question: 'How does the billing system work?',
      answer: 'The billing module automates invoice generation based on cargo handling activities, tracks payments, and generates aging reports. It streamlines the billing process while monitoring payment status, making it easier to manage financial transactions and track pending payments.',
    },
    {
      question: 'What security measures protect sensitive cargo information?',
      answer: 'Our system employs robust security measures including role-based access controls and secure data storage. Each user role (Customer Service, Declarant, Shipping, Accountant, Operations, Director) has specific permissions aligned with their responsibilities.',
    },
    {
      question: 'Can the system handle our current cargo volume?',
      answer: 'Yes, the system is designed to efficiently manage 40-100 files monthly with the capability to scale up as needed. It can handle various cargo types and maintain organized records of all transactions and documentation.',
    },
    {
      question: 'How accessible is the system across different channels?',
      answer: 'The Clearing and Forwarding Management System is accessible through multiple channels including web portal, mobile app, email, phone, and secure messaging. Users can access and manage cargo files seamlessly regardless of their location.',
    },
    {
      question: 'What kind of reporting capabilities are available?',
      answer: 'The system provides comprehensive reporting tools for tracking file status, cargo movement, invoice aging, and operational performance. You can generate daily, weekly, and monthly reports to monitor efficiency and make data-driven decisions.',
    },
    {
      question: 'How are shipping line integrations managed?',
      answer: 'The system interfaces with major shipping lines (such as Maersk, MSC, CMA CGM) to process delivery orders and track cargo status. It maintains updated records of shipping line documentation and facilitates efficient communication between all parties.',
    }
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