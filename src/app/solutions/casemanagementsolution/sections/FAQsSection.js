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
      question: 'What is a Case Management System used for?',
      answer: 'A case management system centralizes data and streamlines workflows for complaintsmanagement, whistleblowing services, and investigations. It is used by government entities,audit regulators, HR, and legal services to ensure compliance, manage cases efficiently, and enhance communication and security.',
    },
    {
      question: 'How secure is a Case Management System?',
      answer: 'Case management systems are highly secure, employing advanced security measures such as encryption, role-based access control, and regular security audits to protect sensitive data.',
    },
    {
      question: 'Can a Case Management System be customized to fit specific needs?',
      answer: 'Yes, case management systems can be customized to meet the specific needs of different organizations, including tailored workflows, forms, and reporting capabilities.',
    },
    {
      question: 'Can a Case Management System integrate with other systems?',
      answer: 'Yes, most case management systems can integrate with other systems such asdocument management, ERP, and third-party systems to streamline processes and enhance functionality.',
    },
    {
      question: 'How does Case Management Software improve workflow and productivity?',
      answer: 'Case management software improves workflow and productivity by automating routine tasks, leveraging machine learning/AI for smarter insights, providing real-time access to case information, enabling better collaboration, and ensuring that cases are managed consistently and efficiently.',
    },
    {
      question: 'Is there a need to increase IT Support Staff to maintain the system?',
      answer: 'Not necessarily. Modern case management systems are designed to be low-maintenance, often requiring minimal IT support. Cloud-based solutions further reduce the need for in-house maintenance',
    },
    {
      question: 'How long does Case Management Implementation take?',
      answer: 'Implementing a case management system typically takes 3-6 months, depending on user requirements. Using agile methodology and a design thinking process, the implementation is streamlined and user-focused, ensuring a flexible and efficient setup that meets specific needs.',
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
