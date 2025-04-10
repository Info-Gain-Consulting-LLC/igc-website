import Image from 'next/image'
import React from 'react'
import PrivacyImg from '../../../public/Images/privacy.jpg'
import Breadcrumb from '../components/Breadcrumb'
import SectionHeader from '../components/SectionHeader'
import Link from 'next/link'
import { WEBSITE_HOST_URL } from '../lib/constants'
import ParagraphHeader from '../components/ParagraphHeader'

const meta ={
    title: "Info Gain Consulting Privacy Policy",
    description: "Official Privacy Policy for Info Gain Consulting",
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
      url: `${WEBSITE_HOST_URL}/privacypolicy`,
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

export default function PrivacyPolicy() {
  return (
    <main className='flex flex-col'>
        <div className="relative overflow-hidden md:h-[300px]">
            <Image
                src={PrivacyImg}
                className="w-full object-cover object-center"
                alt="Hero Section Image"
                quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacitypage to-transparent"></div>
            <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
            <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">Privacy Policy</h3>
            </div>
        </div>
        <div className='relative flex flex-col pb-10'>
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
            <Breadcrumb title={'Privacy Policy'} />
            <SectionHeader text={'Info Gain Consulting Privacy Policy'} />
            <div className='flex flex-col p-5  md:px-10 lg:px-20'>
                <p className='text-primary font-medium md:text-justify'>
                    This Privacy Policy sets out how Info Gain Consulting and its subsidiaries (“we”, “us” or “our”) use and protect any information that you give us when you use our App (“Info Gain Case Management Solution”). Info Gain is committed to ensuring that your privacy is protected. Should we ask you to provide certain information by which you can be identified when using this App, then you can be assured that it will only be used in accordance with this Privacy Policy. This policy is effective from 19th April 2023
                </p>
                <ParagraphHeader text={'1. What information do we collect?'}/>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may collect the following information from you:
                </p>
                <ul className='list-disc list-inside'>
                    <li className='text-primary font-medium md:text-justify py-2'><strong>Personal information</strong>, such as your name, email address, and other contact information.</li>
                    <li className='text-primary font-medium md:text-justify py-2'><strong>Usage information</strong>, such as information about how you use the App, your device information, and your browser information.</li>
                    <li className='text-primary font-medium md:text-justify py-2'><strong>Other information</strong>, such as information you provide us voluntarily, or information from other sources, such as social media platforms.</li>
                </ul>
                <ParagraphHeader text={'2. How do we use the information we collect?'}/>
                    <p className='text-primary font-medium py-2 md:text-justify'>
                        We use the information we collect from you to:
                    </p>    
                    <ul className='list-disc list-inside'>
                        <li className='text-primary font-medium md:text-justify py-2'>Provide and improve our App and services.</li>
                        <li className='text-primary font-medium md:text-justify py-2'>Respond to your requests and inquiries.</li>
                        <li className='text-primary font-medium md:text-justify py-2'>Send you promotional information about our products and services, where you have provided your consent.</li>
                        <li className='text-primary font-medium md:text-justify py-2'>Comply with our legal obligations and protect our legal rights.</li>
                    </ul>
                <ParagraphHeader text={'3. How do we protect your information?'}/>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We are committed to ensuring that your information is secure. In order to prevent unauthorized access or disclosure, we have put in place suitable physical, electronic, and managerial procedures to safeguard and secure the information we collect.
                </p>
                <ParagraphHeader text={'4. Do we share your information?'}/>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may share your information with third parties, such as our service providers and partners, where necessary to provide you with our services, or as required by law. We will not sell, distribute, or lease your personal information to third parties unless we have your permission or are required by law to do so.
                </p>
                <ParagraphHeader text={'5. How long do we keep your information?'}/>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We will retain your information only for as long as necessary for the purposes set out in this Privacy Policy, unless a longer retention period is required by law.
                </p>
                <ParagraphHeader text={'6. Your rights'}/>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    You have certain rights with respect to your personal information, including the right to access, correct, delete, or restrict the use of your personal information. You may also withdraw your consent to the processing of your personal information at any time. To exercise your rights, please contact us using the contact details provided below.
                </p>
                <ParagraphHeader text={'7. Changes to this Privacy Policy'}/>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    We may update this Privacy Policy from time to time by posting a new version on our website. You should check this page occasionally to ensure that you are happy with any changes.
                </p>
                <ParagraphHeader text={'8. Contact us'}/>
                <p className='text-primary font-medium py-2 md:text-justify'>
                    If you have any questions or concerns about this Privacy Policy, please contact us at
                </p>
                <Link className="pt-2 text-primary font-semibold hover:text-black cursor-pointer z-50" href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA" target="_blank" rel="noopener">Parkside Villas<br/>Muthaiga North Road<br/>Nairobi, Kenya</Link>
                <Link href="tel:+1-703-755-0821 " className=" text-primary font-semibold hover:text-black hover:border-b-white z-50">+1-703-755-0821 </Link>
                <h3 className='text-primary font-semibold cursor-pointer'>ask@momentum.biz</h3>
            </div>
        </div>
    </main>
  )
}
