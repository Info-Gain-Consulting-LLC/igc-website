import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
      question: 'What is the Sub-Delegation and Grants Solution?',
      answer: 'The Sub-Delegation and Grants Solution (SDGS) is a comprehensive and innovative platform that digitizes and automates the entire sub-delegation and grants management cycle, from pre-engagement to evaluation and feedback. It helps organizations streamline their grant management processes with features for partner management, proposal handling, evaluation, contract management, and performance monitoring.',
    },
    {
      question: 'What organizations can benefit from the SDGS?',
      answer: 'SDGS is designed for international development agencies, government organizations, non-profit organizations, and educational institutions that manage grants, partnerships, and development programs. Any organization involved in distributing grants, managing sub-awardees, or coordinating multiple partners for program implementation would benefit from this solution.',
    },
    {
      question: 'How does the partner management feature work?',
      answer: 'The partner management feature allows you to register, vet, and communicate with potential partners through a secure portal. You can maintain comprehensive partner profiles with qualification data, past performance history, and relevant documents. The system also enables you to categorize partners based on expertise, geographical focus, and other criteria for better matching with project opportunities.',
    },
    {
      question: 'Can SDGS handle the entire grant lifecycle?',
      answer: 'Yes, SDGS is designed to manage the complete grant lifecycle from initial call for proposals through implementation to final evaluation. It includes modules for partner registration, proposal submission, evaluation, contracting, monitoring, reporting, and closeout. The system ensures seamless transitions between phases with automated workflows and notifications.',
    },
    {
      question: 'How does the evaluation framework function?',
      answer: 'The evaluation framework provides a robust system for assessing partner proposals with customizable criteria, scoring mechanisms, and multi-reviewer capabilities. It allows you to define evaluation stages, assign reviewers, consolidate scores, and generate comprehensive assessment reports. The framework ensures transparent and consistent evaluation of all submissions.',
    },
    {
      question: 'What reporting capabilities does SDGS offer?',
      answer: 'SDGS includes comprehensive reporting tools for program performance, financial metrics, and outcome evaluation. You can generate standard reports or create custom reports based on specific parameters. The system provides visual dashboards, data export options, and scheduled report distribution to keep stakeholders informed about progress and results.',
    },
    {
      question: 'How does SDGS ensure compliance with regulations?',
      answer: 'SDGS includes built-in compliance frameworks that can be customized to reflect your specific regulatory requirements and organizational policies. The system provides automated checks, validation processes, and audit trails to ensure all activities adhere to established rules. It also maintains comprehensive documentation for audit purposes.',
    },
    {
      question: 'Is the solution customizable to our specific needs?',
      answer: 'Yes, SDGS is highly customizable to meet your specific requirements. You can configure workflows, approval processes, evaluation criteria, contract templates, and reporting formats. The solution can be adapted to align with your existing processes while introducing efficiency improvements through automation and standardization.',
    },
    {
      question: 'How secure is the SDGS platform?',
      answer: 'SDGS employs robust security measures including role-based access controls, data encryption, and secure authentication. Built on Microsoft\'s secure cloud infrastructure, it provides compliance with major security standards. The system maintains detailed audit logs of all actions and implements comprehensive data protection protocols.',
    },
    {
      question: 'How do we get started with SDGS?',
      answer: 'Getting started with SDGS involves an initial consultation to understand your specific needs, followed by a tailored implementation plan. Our team will guide you through configuration, data migration, testing, and training to ensure a smooth transition. We provide ongoing support after deployment to help you maximize the value of the solution.',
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