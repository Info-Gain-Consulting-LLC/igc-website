import Image from 'next/image'
import React from 'react'
import TermsImg from '../../../public/Images/terms.jpg'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeader from '../components/SectionHeader'
import Link from 'next/link'
import { WEBSITE_HOST_URL } from '../lib/constants'
import ParagraphHeader from '../components/ParagraphHeader'

const meta = {
  title: "Info Gain Consulting Terms and Conditions",
  description: "Official Terms and Conditions for Info Gain Consulting",
  image: `${WEBSITE_HOST_URL}/igcmeta.png`
}

export const metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    title: meta.title,
    description: meta.description,
    type: 'website',
    locale: 'en_US',
    url: `${WEBSITE_HOST_URL}/termsandconditions`,
    site_name: meta.title,
    images: [
      {
        url: meta.image,
      }
    ]
  },
  twitter: {
    title: meta.title,
    description: meta.description,
    images: meta.image,
    card: 'summary_large_image',
  },
  alternatives: {
    canonical: WEBSITE_HOST_URL
  }
};

export default function TermsAndConditions() {
  return (
    <main className='flex flex-col'>
        <div className="relative overflow-hidden md:h-[300px]">
            <Image
                src={TermsImg}
                className="w-full object-cover object-center"
                alt="Terms and Conditions Hero Image"
                quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacitypage to-transparent"></div>
            <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
                <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">Terms and Conditions</h3>
            </div>
        </div>
        <div className='relative flex flex-col pb-10'>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
            <Breadcrumb title={'Terms and Conditions'} />
            <SectionHeader text={'IGC Contract Management System Terms and Conditions of use'} />
            <div className='flex flex-col p-5 md:px-10 lg:px-20'>
                <div className="mb-4">
                    <p className='text-primary font-medium md:text-justify'>
                        <span className="font-bold">Effective Date: 01/04/2025</span>
                    </p>
                    <p className='text-primary font-medium md:text-justify mt-4'>
                        Welcome to the IGC Contract Management System (the &quot;Application&quot;), developed by Info Gain Consulting (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) and delivered via the Microsoft Dynamics 365 platform. By accessing or using this Application, you (&quot;User&quot;, &quot;you&quot;) agree to be bound by the following Terms and Conditions.
                    </p>
                </div>

                <ParagraphHeader text={'1. Acceptance of Terms'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    By accessing, installing, or using the Application, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions and our Privacy Policy. If you do not agree with these terms, you should not use the Application.
                </p>

                <ParagraphHeader text={'2. Access and Use'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    You are granted a non-exclusive, non-transferable, and revocable license to use the Application solely for internal business purposes related to contract lifecycle management.
                </p>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    You agree not to:
                </p>
                <ul className='list-disc list-inside'>
                    <li className='text-primary font-medium md:text-justify py-1'>Use the Application for any unlawful purpose;</li>
                    <li className='text-primary font-medium md:text-justify py-1'>Attempt to reverse-engineer, decompile, or copy any part of the Application;</li>
                    <li className='text-primary font-medium md:text-justify py-1'>Interfere with or disrupt the security or functionality of the Application.</li>
                </ul>

                <ParagraphHeader text={'3. Data and Privacy'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    All data entered and processed through the Application remains the property of the user or client organization. We are committed to maintaining the confidentiality and security of such data in accordance with Microsoft&apos;s compliance standards and applicable data protection laws.
                </p>

                <ParagraphHeader text={'4. Integration with Microsoft Services'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    This Application is built on PowerApps Model-Driven apps and utilizes components of Microsoft Dataverse and Dynamics 365 Customer Service. Use of Microsoft services is subject to Microsoft&apos;s own Terms of Use and Service Level Agreements. Users must ensure appropriate licensing through Microsoft 365.
                </p>

                <ParagraphHeader text={'5. Intellectual Property'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    All trademarks, logos, and content associated with the Application remain the intellectual property of Info Gain Consulting. No part of the Application may be reproduced, redistributed, or resold without our express written permission.
                </p>

                <ParagraphHeader text={'6. Support and Updates'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may offer regular updates, performance improvements, or new features to the Application. Support is provided during business hours or as defined in the service-level agreement (SLA) applicable to your organization.
                </p>

                <ParagraphHeader text={'7. Limitation of Liability'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    To the extent permitted by law, Info Gain Consulting will not be liable for any direct, indirect, incidental, or consequential damages arising from the use or inability to use the Application, including data loss or system downtime.
                </p>

                <ParagraphHeader text={'8. Termination'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We reserve the right to suspend or terminate access to the Application for any breach of these Terms and Conditions or misuse of the system.
                </p>

                <ParagraphHeader text={'9. Amendments'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may revise these Terms from time to time. Continued use of the Application after any changes constitutes acceptance of the updated Terms.
                </p>

                <ParagraphHeader text={'10. Contact'} />
                <p className='text-primary font-medium py-2 md:text-justify'>
                    For questions, support, or to request a copy of our Privacy Policy, contact us at:
                </p>
                <div className="flex flex-col mt-2 z-50">
                    <h3 className='text-primary font-semibold'>Info Gain Consulting</h3>
                    <h3 className='text-primary font-semibold cursor-pointer mt-2'>Email: skioko@infogainconsulting.com</h3>
                    <Link href="tel:+254727140583" className="text-primary font-semibold hover:text-black hover:border-b-white">Phone: +254 (727) 140-583</Link>
                    <Link className=" text-primary font-semibold hover:text-black cursor-pointer z-50" href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA" target="_blank" rel="noopener">Parkside Villas<br/>Muthaiga North Road<br/>Nairobi, Kenya</Link>
                </div>
            </div>
        </div>
    </main>
  )
}