import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
      question: 'What is the Bid and Contract Management Solution?',
      answer: 'Our Bid and Contract Management Solution is a comprehensive platform designed to streamline and automate the entire procurement process, from bid request and preparation to contract management and monitoring. The solution offers customizable bid proposals, analysis, seamless integration, and robust compliance and security features.',
    },
    {
      question: 'What types of organizations can benefit from this solution?',
      answer: 'Our solution is designed for various organizations including government agencies, educational institutions, healthcare providers, private corporations, and non-profit organizations that manage procurement processes, vendor relationships, and contract lifecycles.',
    },
    {
      question: 'How does the customizable bid proposal feature work?',
      answer: 'The customizable bid proposal feature allows you to create tailored bid proposals with pre-defined templates that can be customized based on your specific requirements. The solution also includes AI-powered capabilities to enhance the quality and relevance of your bid proposals.',
    },
    {
      question: 'What kind of bid analysis features are included?',
      answer: 'The solution provides intuitive dashboards and comprehensive reports that allow you to compare and analyze bids effectively. These tools help you make informed decisions by presenting key metrics, comparisons, and insights in an easy-to-understand format.',
    },
    {
      question: 'How does the solution enhance compliance and governance?',
      answer: 'Our solution ensures adherence to compliance standards and robust governance with Azure security capabilities and Power Platform Center for Enablement. It provides audit trails, permission controls, and document versioning to safeguard data security and integrity throughout the procurement process.',
    },
    {
      question: 'Can the solution integrate with our existing systems?',
      answer: 'Yes, our Bid and Contract Management Solution seamlessly integrates with existing systems including ERP platforms, financial management software, and document management systems. This integration streamlines your procurement processes and ensures data consistency across your organization.',
    },
    {
      question: 'How does the solution help with contract management?',
      answer: 'The solution automates the conversion of awarded bids into contracts and provides tools for contract lifecycle management, including milestone tracking, renewal alerts, and performance monitoring. This helps you maintain oversight of your agreements and ensure compliance with contract terms.',
    },
    {
      question: 'What kind of security measures are in place to protect sensitive bid data?',
      answer: 'Our solution employs robust security measures including role-based access controls, data encryption, and secure data storage. It complies with industry standards to ensure the confidentiality and integrity of your procurement data.',
    },
    {
      question: 'Is training and support available for the solution?',
      answer: 'Yes, we provide comprehensive training and ongoing support to ensure you get the most value from our solution. Our team is available to help with implementation, user training, and technical support as needed.',
    },
    {
      question: 'How can I get started with the Bid and Contract Management Solution?',
      answer: 'To get started, you can contact us for a free consultation and demo. We will assess your specific needs and help you implement the solution in a way that best addresses your procurement challenges and objectives.',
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