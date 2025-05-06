import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
      question: 'What services does your ICT Infrastructure Solutions include?',
      answer: 'Our ICT Infrastructure Solutions include data center design and implementation, disaster recovery site setup, network infrastructure development, security systems installation, equipment procurement and configuration, power and cooling solutions, and infrastructure assessment services. We provide end-to-end solutions tailored to your organization\'s specific needs and objectives.',
    },
    {
      question: 'How do I know if my organization needs a data center upgrade?',
      answer: 'Signs that your organization may need a data center upgrade include performance issues with existing systems, increasing downtime or reliability problems, inadequate capacity for current or future needs, security vulnerabilities, high energy consumption, cooling challenges, or difficulty meeting compliance requirements. We offer comprehensive infrastructure assessments to evaluate your current setup and provide recommendations.',
    },
    {
      question: 'What is the process for implementing a disaster recovery site?',
      answer: 'Implementing a disaster recovery site begins with a thorough assessment of your critical systems and data, followed by developing a comprehensive recovery strategy that defines recovery time objectives (RTOs) and recovery point objectives (RPOs). We then design and build the secondary site with appropriate hardware, software, and connectivity, implement data replication and backup systems, establish failover procedures, and conduct regular testing to ensure readiness.',
    },
    {
      question: 'How can improved ICT infrastructure benefit my organization?',
      answer: 'Enhanced ICT infrastructure can provide numerous benefits including improved performance and reliability, increased security and data protection, better scalability for growth, reduced operational costs through efficiency gains, improved business continuity capabilities, streamlined compliance with regulatory requirements, and greater agility to adapt to changing business needs and technologies.',
    },
    {
      question: 'What security measures are implemented in your infrastructure solutions?',
      answer: 'Our infrastructure solutions incorporate multiple layers of security including physical security for data centers, network security with firewalls and intrusion detection systems, access control mechanisms, encryption for data at rest and in transit, security monitoring and logging systems, vulnerability management processes, and compliance with industry security standards. We design comprehensive security solutions tailored to your specific requirements and risk profile.',
    },
    {
      question: 'How long does it typically take to implement a data center or ICT infrastructure project?',
      answer: 'The timeline for implementing ICT infrastructure projects varies based on scope, complexity, and organizational requirements. Typically, small to medium-sized data center implementations take 3-6 months, while larger enterprise projects may require 6-12 months or more. Disaster recovery site implementations generally follow similar timelines. We provide detailed project schedules during the planning phase and work diligently to meet agreed-upon milestones.',
    },
    {
      question: 'Do you provide ongoing support and maintenance for implemented infrastructure?',
      answer: 'Yes, we offer comprehensive support and maintenance services for all our infrastructure implementations. Our support services include 24/7 monitoring, regular maintenance and updates, troubleshooting and issue resolution, performance optimization, security patch management, and proactive system health checks. We provide flexible support plans tailored to your specific needs and operational requirements.',
    },
    {
      question: 'What makes Info Gain\'s ICT Infrastructure Solutions different from other providers?',
      answer: 'Info Gain\'s ICT Infrastructure Solutions stand out through our comprehensive approach that combines technical expertise with business understanding. We focus on creating tailored solutions that align with your specific organizational needs, future growth plans, and budget considerations. Our team brings extensive experience across various industries, ensuring that our implementations reflect best practices while addressing your unique challenges. Additionally, we prioritize knowledge transfer and building internal capacity to ensure long-term success.',
    },
    {
      question: 'How do you ensure minimal disruption during infrastructure implementations?',
      answer: 'We employ careful planning and phased implementation approaches to minimize disruption to your ongoing operations. This includes detailed migration strategies, off-hours work where appropriate, temporary parallel systems during transitions, extensive testing before cutover, and comprehensive rollback plans. Our project management methodology emphasizes clear communication, stakeholder involvement, and careful coordination to ensure smooth transitions with minimal impact on business operations.',
    },
    {
      question: 'What types of organizations have you provided ICT infrastructure solutions for?',
      answer: 'We have successfully implemented ICT infrastructure solutions for a diverse range of organizations including government agencies, educational institutions, healthcare providers, financial services companies, manufacturing firms, and non-profit organizations. Our experience spans organizations of various sizes, from small businesses to large enterprises, each with unique requirements and challenges that we\'ve helped address through customized infrastructure solutions.',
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