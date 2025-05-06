"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import ModuleCard from '@/app/components/ModuleCard';
import { Computer, Phone, Mail, MessageSquare, Smartphone, Server, CloudCog, Network, Shield, Database, BarChart4 } from 'lucide-react';

const moduleContent = [
    {
        id: 1,
        title: 'Data Center Solutions',
        content: `<div> 
                    <p>Our data center solutions provide a comprehensive approach to creating robust, efficient, and secure computing environments. Key features include:</p>
                    <ul>
                        <li>Custom data center design and architecture planning</li>
                        <li>Server installation and configuration</li>
                        <li>Storage solutions implementation</li>
                        <li>Rack design and cable management</li>
                        <li>Environmental monitoring systems</li>
                        <li>Scalable infrastructure planning for future growth</li>
                    </ul>
                    <p>We ensure that your data center is built to industry standards with reliability, security, and performance as primary considerations.</p>
                  </div>`,
        Component: Server,
    },
    {
        id: 2,
        title: 'Disaster Recovery Sites',
        content: `<div>
                    <p>Our disaster recovery site solutions enable business continuity in case of emergencies. Key components include:</p>
                    <ul>
                        <li>Comprehensive disaster recovery planning</li>
                        <li>Secondary site setup and configuration</li>
                        <li>Data replication and backup systems</li>
                        <li>Automated failover mechanisms</li>
                        <li>Regular testing and validation procedures</li>
                        <li>Recovery time objective (RTO) and recovery point objective (RPO) planning</li>
                    </ul>
                    <p>We design and implement disaster recovery solutions that minimize downtime and ensure critical data and systems remain accessible even during unexpected events.</p>
                  </div>`,
        Component: CloudCog,
    },
    {
        id: 3,
        title: 'Network Infrastructure',
        content: `<div>
                    <p>Our network infrastructure services create secure, reliable, and high-performance connectivity solutions. Key aspects include:</p>
                    <ul>
                        <li>Network design and architecture planning</li>
                        <li>Router and switch installation and configuration</li>
                        <li>Wireless network implementation</li>
                        <li>VPN and remote access solutions</li>
                        <li>Network segmentation and traffic optimization</li>
                        <li>Performance monitoring and management systems</li>
                    </ul>
                    <p>We build network infrastructures that support your organization's communication needs while ensuring security, reliability, and scalability.</p>
                  </div>`,
        Component: Network,
    },
    {
        id: 4,
        title: 'Security Systems',
        content: `<div>
                    <p>Our comprehensive security systems protect your critical infrastructure from threats. Key components include:</p>
                    <ul>
                        <li>Firewall installation and configuration</li>
                        <li>Intrusion detection and prevention systems</li>
                        <li>Access control mechanisms</li>
                        <li>Security monitoring and alerting</li>
                        <li>Vulnerability assessment and remediation</li>
                        <li>Security policy development and implementation</li>
                    </ul>
                    <p>We implement layered security measures that safeguard your systems and data from unauthorized access, breaches, and other security threats.</p>
                  </div>`,
        Component: Shield,
    },
    {
        id: 5,
        title: 'Database Systems',
        content: `<div>
                    <p>Our database system services ensure efficient data storage, management, and accessibility. Key features include:</p>
                    <ul>
                        <li>Database server installation and configuration</li>
                        <li>High-availability database setup</li>
                        <li>Data migration and integration</li>
                        <li>Performance optimization</li>
                        <li>Backup and recovery solutions</li>
                        <li>Database security implementation</li>
                    </ul>
                    <p>We design and implement database systems that ensure data integrity, availability, and security while providing optimal performance for your applications.</p>
                  </div>`,
        Component: Database,
    },
    {
        id: 6,
        title: 'Infrastructure Assessment',
        content: `<div>
                    <p>Our infrastructure assessment services provide a comprehensive evaluation of your existing IT systems. Key aspects include:</p>
                    <ul>
                        <li>Current infrastructure documentation and analysis</li>
                        <li>Performance and capacity evaluation</li>
                        <li>Security vulnerability assessment</li>
                        <li>Scalability and growth potential analysis</li>
                        <li>Compliance and best practices review</li>
                        <li>Detailed recommendations for improvement</li>
                    </ul>
                    <p>We conduct thorough assessments to identify strengths, weaknesses, and opportunities for optimization in your current infrastructure, providing a roadmap for future enhancements.</p>
                  </div>`,
        Component: BarChart4,
    }
];

export default function HowItWorksSection() {
  return (
    <div className='flex flex-col'>
        <SectionHeader text={'How it works'}/>
        <div className='px-10 lg:px-20 py-5 text-center'>
            <h2 className='text-xl text-primary font-bold p-2'>Infrastructure Implementation Process</h2>
            <p className='font-medium p-2'>Access your infrastructure through multiple communication channels:</p>
            <div className='flex flex-col md:flex-row gap-5 md:gap-10 justify-center items-center font-medium p-2'>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Computer className='h-6 w-6 stroke-primary'/>
                    <span>Web Portal</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Smartphone className='h-6 w-6 stroke-primary'/>
                    <span>Mobile App</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Mail className='h-6 w-6 stroke-primary'/>
                    <span>Email</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <Phone className='h-6 w-6 stroke-primary'/>
                    <span>Phone</span>
                </motion.div>
                <motion.div
                    whileHover={{y:-5}}
                    transition={{type: 'spring', stiffness: 300}} 
                    className='flex gap-2 cursor-pointer'>
                    <MessageSquare className='h-6 w-6 stroke-primary'/>
                    <span>Secure Messages</span>
                </motion.div>
            </div>
        </div>
        <motion.div 
            initial={{ opacity: 0, y:100 }}
            whileInView={{ opacity: 1, y:0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
            className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 xl:gap-20 py-10 px-10 lg:px-20'>
            {moduleContent.map((module, index) => (
                <ModuleCard 
                    key={index}
                    id={module.id}
                    title={module.title}
                    content={module.content}
                    Component={module.Component}
                />
            ))}
        </motion.div>
    </div>
  );
}