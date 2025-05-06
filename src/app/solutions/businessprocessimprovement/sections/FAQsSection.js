import FAQ from '@/app/components/FAQ';
import SectionHeader from '@/app/components/SectionHeader';
import React from 'react'

export default function FAQsSection() {
  const faqItems = [
    {
      question: 'What exactly is Business Process Improvement, and how can it help improve my business?',
      answer: 'Business Process Improvement (BPI) is a method of analyzing and optimizing how tasks and workflows operate within your business. By identifying inefficiencies, bottlenecks, and outdated procedures, BPI helps streamline operations, reduce costs, and improve overall performance. For businesses that have been operating for years, BPI offers a way to ensure operations run as smoothly as possible while adapting to changing market demands.',
    },
    {
      question: 'My business has been running for years without BPI—why should I consider it now?',
      answer: 'Even if your business is functioning well, there\'s always room for improvement. As markets evolve and competition increases, BPI helps identify areas where you may be losing time or money, even if it\'s not obvious. It\'s about staying ahead, improving customer satisfaction, and preparing your business for future growth or technological advancements, especially in areas that have become less efficient over time.',
    },
    {
      question: 'How difficult is it to implement Business Process Improvement, and will it disrupt my current operations?',
      answer: 'BPI doesn\'t have to be disruptive. It involves analyzing current workflows and making gradual adjustments to improve them. In most cases, the changes are incremental, focusing on small but impactful improvements. The process is designed to minimize disruptions, and the long-term benefits—such as more efficient operations and reduced overhead—quickly outweigh any short-term inconveniences.',
    },
    {
      question: 'Is Business Process Improvement really necessary for small to medium-sized businesses like mine?',
      answer: 'Absolutely. Small and medium-sized businesses often operate with leaner teams, which means inefficiencies can have a bigger impact on productivity and profitability. BPI can help uncover areas where resources are being wasted, manual tasks can be automated, or communication gaps are slowing things down. It allows your business to operate more efficiently, respond faster to market changes, and make the most of available resources.',
    },
    {
      question: 'What kind of Return on Investment (ROI) can I expect from implementing Business Process Improvement?',
      answer: 'The ROI from BPI is typically seen through cost savings, increased efficiency, and improved customer satisfaction. By eliminating unnecessary steps and optimizing workflows, you can expect faster delivery times, fewer errors, and reduced overhead costs. In the long run, this leads to better profit margins and a business that\'s more adaptable to change, all without needing to significantly increase spending.',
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