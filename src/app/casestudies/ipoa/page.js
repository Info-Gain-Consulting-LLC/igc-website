import ClientOverview from '@/app/assets/IPOA/ClientOverview'
import ProjectOverviewDark from '@/app/assets/IPOA/ProjectOverviewDark'
import ProjectOverviewLight from '@/app/assets/IPOA/ProjectOverviewLight'
import TheChallengeDark from '../../../../public/Images/thechallengedark.svg'
import TheChallengeLight from '@/app/assets/IPOA/TheChallengeLight'
import SectionHeader from '@/app/components/SectionHeader'
import React from 'react'
import SolutionSVG from '../../../../public/Images/solution.svg'
import CMSCaseIntake from '../../../../public/Images/CMSCaseintake.PNG'
import CMSDashboard from '../../../../public/Images/CMSdashboard.PNG'
import Link from 'next/link'
import Image from 'next/image'

export default function IPOACaseStudy() {
  return (
    <main className='flex flex-col'>
        <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10'>
            <div className='flex flex-col h-full md:w-1/2'>
                <SectionHeader text={'Client Overview'} className={'text-white'}/>
                <ClientOverview />
            </div>
            <div className='flex flex-col md:w-1/2 gap-5 p-10'>
                <p><span className='font-bold'>Client: </span>Independent Policing Oversight Authority (IPOA)</p>
                <p><span className='font-bold'>Mandate: </span>Oversight in police work and activities</p>
                <p><span className='font-bold'>Contracting Agency: </span>US State Department, Bureau of International Narcotics and Law Enforcement Affairs (INL)</p>
                <span className='font-bold'>Services: </span>
                <ul className='list-disc list-inside'>
                    <li>Case Management System</li>
                    <li>Enterprise Resource Planning System (ERP)</li>
                    <li>Customer Relationship Management System (CRM)</li>
                    <li>Business Intelligence (BI)</li>
                    <li>Call Center and IP Telephony Setup</li>
                    <li>Data Center and Disaster Recovery Site Build</li>
                    <li>Document Management System</li>
                </ul>
            </div>
        </div>
        <div className='flex flex-col md:flex-row py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='flex flex-col gap-5 md:w-1/2'>
                <SectionHeader text={'The Challenge'}/>
                <p>The Independent Policing Oversight Authority (IPOA) plays a crucial role in <span className='text-primary font-medium'>overseeing police activities</span> and <span className='text-primary font-medium'>ensuring accountability</span> within Kenya's law enforcement agencies. </p>
                <p>As a watchdog organization, IPOA is responsible for receiving, processing, and investigating complaints against police misconduct, with the ultimate aim of promoting transparency, justice, and public confidence in the police force</p>
            </div>
            <div className='md:w-1/2'>
                <TheChallengeLight/>
            </div>
        </div>
        <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='md:w-1/2'>
                <Image
                    src={TheChallengeDark}
                    className="h-full lg:w-full"
                    height={360}
                    width={460}
                    alt="IPOA Case Study Page Svg"
                    quality={100}
                    />
                </div>
            <div className='flex flex-col md:w-1/2 gap-5'>
                <p>However, the organization's manual case management system posed significant challenges, impeding its ability to effectively carry out its mandate.</p>
                <p>Faced with issues such as :</p>
                <ul className='list-disc list-inside'>
                    <li>Document misplacement</li>
                    <li>Cumbersome reporting processes</li>
                    <li>Inefficient communication channels</li>
                </ul>
                <p>IPOA needed a comprehensive digital solution to enhance its operational efficiency and transparency.</p>
                <p>This case study explores how Info Gain partnered with IPOA to transform its case management system, leading to <span>remarkable improvements</span> in service delivery and oversight capabilities.</p>
            </div>
        </div>
        <div className='flex flex-col md:flex-row py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='flex flex-col gap-5 md:w-1/2'>
                <SectionHeader text={'Project Overview'} />
                <p>To approach the transformation of IPOA's case management system, Info Gain began with <span className='text-primary font-medium'>primary research</span>, conducting in-depth interviews and workshops with IPOA stakeholders. </p>
                <p>These sessions provided firsthand insights into existing processes, pain points, and desired outcomes.</p>
                <p><span className='text-primary font-medium'>"The interviews were eye-opening. They revealed the extent of the inefficiencies and the urgent need for change,"</span> said George, CEO of Info Gain Consulting.</p>
            </div>
            <div className='md:w-1/2 md:p-10'>
                <ProjectOverviewLight />
            </div>
        </div>
        <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='md:w-1/2'>
                <ProjectOverviewDark />
            </div>
            <div className='flex flex-col gap-5 md:w-1/2'>
                <p>The primary problems identified included:</p>
                <ul className='list-disc list-inside'>
                    <li>Lack of transparency in case tracking</li>
                    <li>Frequent document misplacements across departments</li>
                    <li>Inefficient communication channels</li>
                </ul>
                <p>All of which contributed to prolonged case lifecycles and diminished service delivery.</p>
                <p>Info Gain considered various solutions to address these challenges. Each alternative was scrutinized based on its potential to address the root causes identified during data-driven analysis.</p>
                <p><span>"Info Gain’s approach was comprehensive. They didn’t just propose a digital solution; they ensured it was tailored to our specific needs," </span>commented the IPOA Board Chair.</p>
            </div>
        </div>
        <div className='flex flex-col py-16 px-10 lg:px-20 xl:px-40 gap-10'>
            <SectionHeader text={'Challenges Encountered'} />
            <div className='grid md:grid-cols-2 gap-5 font-medium'>
                <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                    Undefined business processes
                </div>
                <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                    Limited user availability for requirements gathering, testing, and training
                </div>
                <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                    Resistance from business users to adopt the new system
                </div>
                <div className='bg-primary hover:bg-black rounded-2xl shadow-lg text-white text-center p-5 md:px-10 xl:p-20'>
                    Insufficient support from top-level leadership
                </div>
            </div>
        </div>
        <div className='flex flex-col bg-primary py-16 px-10 lg:px-20 xl:px-40 gap-10'>
            <SectionHeader text={'Solutions Implemented'} className={'text-white'}/>
            <div className='grid md:grid-cols-2 gap-5 font-medium'>
                <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                   <h3 className='text-lg font-semibold'>Digital Platform Integration:</h3>
                   <p>Implemented a comprehensive digital system integrating records management, complaints handling, investigations, and legal processes.</p>
                </div>
                <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                    <h3 className='text-lg font-semibold'>Document Management System:</h3>
                    <p>Established a standardized system for document digitization and management to ensure accessibility and reduce misplacement risks.</p>
                </div>
                <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                    <h3 className='text-lg font-semibold'>Real Time Reporting and Analytics:</h3>
                    <p>Developed a business intelligence dashboard for real-time monitoring of case progress and performance metrics</p>
                </div>
                <div className='flex flex-col bg-white hover:bg-black hover:text-white rounded-2xl shadow-lg text-primary text-center p-5 md:px-10 xl:p-20'>
                    <h3 className='text-lg font-semibold'>Infrastructure Upgrades:</h3>
                    <p>Enhanced data security with building a Tier 3 data center and redundancy site to meet regulatory standards.</p>
                </div>
            </div>
        </div>
        <div className='flex flex-col md:flex-row py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='md: w-1/2'>
                <SectionHeader text={'The Results'} />
                <Image
                    src={CMSCaseIntake}
                    height={400}
                    width={700}
                    alt="Solution Page Svg"
                    quality={100}
                />
            </div>
            <div className='flex flex-col justify-center gap-10'>
                <div>
                    <h3 className='text-primary font-semibold'>Efficiency Gains:</h3>
                    <p>Reduced average case processing times from 3 months to 21 days, enhancing operational efficiency.</p>
                </div>
                <div>
                    <h3 className='text-primary font-semibold'>Improved Document Management:</h3>
                    <p>Virtually eliminated file misplacement issues, improving transparency and accountability.</p>
                </div>
                <div>
                    <h3 className='text-primary font-semibold'>Enhanced Decision-Making:</h3>
                    <p>Empowered stakeholders with real-time insights for informed decision-making and resource allocation.</p>
                </div>
            </div>
        </div>
        <div className='flex flex-col md:flex-row bg-primary text-white py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='md:w-1/2'>
                <Image
                    src={CMSDashboard}
                    height={400}
                    width={700}
                    alt="Solution Page Svg"
                    quality={100}
                />
            </div>
            <div className='flex flex-col justify-center md:w-1/2 gap-10'>
                <div>
                    <h3 className='font-semibold'>Data Security: </h3>
                    <p>Strengthened data protection measures, ensuring compliance and safeguarding sensitive information.</p>
                </div>
                <div>
                    <h3 className='font-semibold'>Operational Readiness: </h3>
                    <p>Equipped staff with necessary skills to maximize system utilization, fostering a culture of efficiency and accountability.</p>
                </div>
            </div>
        </div>
        <div className='flex flex-col md:flex-row py-16 px-10 lg:px-20 gap-10 lg:h-[550px]'>
            <div className='md:w-1/2'>
                <SectionHeader text={'Get Involved'} />
                <Image
                    src={SolutionSVG}
                    className="h-[90%] w-full mt-5"
                    height={360}
                    width={460}
                    alt="Solution Page Svg"
                    quality={100}
                />
            </div>
            <div className='flex flex-col justify-center md:w-1/2 gap-10'>
                <p>To receive a free white paper on Case Management Systems and learn how Info Gain can help transform your organization's operations, click on the link below <a className='text-primary font-semibold hover:text-black' href="#">Case Management System White Paper</a> or contact us at <span className='text-primary font-semibold hover:text-black'>enquiries@infogainconsulting.com</span></p>
                <p>Transform your case management process today with Info Gain Consulting</p>
                <p>Take a look at our <Link className='text-primary font-semibold hover:text-black' href={'/solutions/1'}>Case Management Solution</Link></p>
            </div>
        </div>
    </main>
  )
}
