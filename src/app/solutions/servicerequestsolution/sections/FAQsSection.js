import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
        question: 'What is the Service Request Solution?',
        answer: 'Our Service Request Solution is a web-based platform that allows your employees to submit service requests for various needs, such as travel allowance, equipment procurement, IT support, etc. The platform provides a user-friendly portal where employees can log in, choose from a list of predefined services, and submit their requests, which then go through an internal approval workflow.'
    },
    {
        question: 'How does the Service Request Solution benefit my organization?',
        answer: 'The Service Request Solution simplifies and automates the service request process, reducing manual effort and streamlining workflows. It improves transparency by providing requestors with visibility into their request status, optimizes resource allocation by assigning requests to the appropriate personnel, and enhances accountability by maintaining an audit trail of request approvals and actions taken.'
    },
    {
        question: 'Can the Service Request Solution be customized to fit our organization’s needs?',
        answer: 'Yes, the Service Request Solution allows you to customize the workflow according to your organization’s specific requirements and approval hierarchies. You can define the stages, roles, and approval steps to align with your internal processes.'
    },
    {
        question: 'What kind of services can be requested through the Service Request Solution?',
        answer: 'Employees can request various services through the platform, including travel allowances, equipment procurement, IT support, and more. The platform supports categorization by department, making it easy for employees to find and request the services they need.'
    },
    {
        question: 'How does the Service Request Solution improve transparency?',
        answer: 'The Service Request Solution enhances transparency by providing requestors with visibility into their request status throughout the process. This helps avoid confusion and miscommunication between requestors and service providers.'
    },
    {
        question: 'Can requestors cancel their service requests?',
        answer: 'Yes, the platform gives requestors the option to terminate their requests at predefined stages in the workflow, providing them with greater control and flexibility.'
    },
    {
        question: 'How do I get started with the Service Request Solution?',
        answer: 'To get started, you can contact us for a free consultation and demo. We will help you set up the platform according to your needs and preferences, and provide training and support to ensure a smooth implementation process.'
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
