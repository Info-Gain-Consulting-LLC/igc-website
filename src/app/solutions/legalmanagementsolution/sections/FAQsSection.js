import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
      question: 'What is the Legal Management System?',
      answer: 'The Legal Management System is a comprehensive platform designed to optimize and automate legal firm workflows. It includes specialized modules for conveyancing, litigation, company registration, succession planning, and general file management, along with integrated billing and client portal features.',
    },
    {
      question: 'What types of legal practices can benefit from this system?',
      answer: 'Our system is designed for various legal professionals including law firms, corporate legal departments, and individual legal practitioners. It\'s particularly valuable for practices handling multiple case types such as property transactions, litigation, business incorporation, and estate planning.',
    },
    {
      question: 'How does the Court Attendance Memo feature work?',
      answer: 'The Court Attendance Memo feature helps streamline court scheduling and reporting within the litigation module. It allows legal professionals to track court dates, create detailed memos, and manage case updates efficiently, ensuring all court-related information is organized and easily accessible.',
    },
    {
      question: 'What client communication features are included?',
      answer: 'The system includes a dedicated Client Portal where clients can submit requests, track case status in real-time, and communicate directly with the legal team. It also features integrated email, SMS, and notification systems to keep clients informed about case progress and deadlines.',
    },
    {
      question: 'How does the billing system work?',
      answer: 'The billing module automates invoice generation based on case activities, tracks payments, and maintains financial records. It streamlines the billing process while ensuring accurate client billing, making it easier to manage payments and generate financial reports.',
    },
    {
      question: 'What security measures are in place to protect sensitive legal data?',
      answer: 'Our system employs robust security measures including encryption, role-based access controls, and secure data storage. It complies with legal and data protection standards to ensure the confidentiality and integrity of all client information and legal documents.',
    },
    {
      question: 'Can the system be customized for our specific legal practice?',
      answer: 'Yes, the system offers customizable workflows for each legal service type. You can tailor processes, assign specific roles and responsibilities, and set up custom deadlines to match your firm\'s unique requirements and operational procedures.',
    },
    {
      question: 'How accessible is the system across different devices?',
      answer: 'The Legal Management System is accessible across multiple channels including web applications and mobile platforms. Users can access and manage cases seamlessly regardless of their location or device, ensuring continuous connectivity and efficient case management.',
    },
    {
      question: 'What kind of reporting and analytics are available?',
      answer: 'The system provides comprehensive reporting tools for tracking case progress, billing efficiency, and client engagement. You can generate reports on various metrics and use these insights to improve operational efficiency and client satisfaction through data-driven decision making.',
    },
    {
      question: 'How long does implementation typically take?',
      answer: 'Implementation timeframes vary based on your practice\'s size and requirements but typically range from 4-8 weeks. We provide thorough training and support throughout the implementation process to ensure a smooth transition and optimal system utilization.',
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