import React from 'react';
import Image from "next/image";
import SolutionHero from "../../../../public/Images/solutions.jpg";
import SolutionSVG from "../../../../public/Images/solution.svg";
import SectionHeader from "../../components/SectionHeader";
import ChevronRight from "@/app/assets/ChevronRight";
import { usePathname } from 'next/navigation'

// Import your solutions data JSON file
import solutionsData from "../../data/solutions.json";
import Link from "next/link";
//import ContactUs from '@/app/components/ContactUs';
//import MessageNotification from '@/app/components/MessageNotification';
import BackButton from '@/app/components/BackButton';
import Breadcrumb from '@/app/components/Breadcrumb';
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import SolutionsContent from '@/app/components/SolutionsContent';

export async function generateMetadata({ params }) {
  // Read route params
  const id = params.id;

  // Fetch data
  const selectedSolution = solutionsData.solutions.find(
    (solution) => solution.id === parseInt(id)
  );

  // Check if the solution is not found
  if (!selectedSolution) {
    return {
      title: 'Solution Not Found',
      description: 'The requested solution does not exist.',
      openGraph: {
        title: 'Solution Not Found',
        description: 'The requested solution does not exist.',
        type: 'website',
        locale: 'en_US',
        url: WEBSITE_HOST_URL,
        site_name: 'Info Gain Consulting',
        images: [
          {
            url: `${WEBSITE_HOST_URL}/igcmeta.png`,
          }
        ]
      },
      twitter: {
        title: 'Solution Not Found',
        description: 'The requested solution does not exist.',
        images: `${WEBSITE_HOST_URL}/igcmeta.png`,
        card: 'summary_large_image',
      },
      alternatives: {
        canonical: WEBSITE_HOST_URL
      }
    };
  }

  const meta = {
    title: `Info Gain Consulting ${selectedSolution.title} Solution`,
    description: selectedSolution.sections[0]?.content,
    image: `${WEBSITE_HOST_URL}/igcmeta.png`
  };

  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'website',
      locale: 'en_US',
      url: `${WEBSITE_HOST_URL}/solutions/${id}`,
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
}

export default function Page({params}) {
  //const [showContact, setShowContact] = useState(false);
  //const [showNotification, setShowNotification] = useState(false);
/*
  const handleFormSubmit = () => {
    // Show the notification after form submission
    setShowContact(false);
    setShowNotification(true);
  };

  const handleCloseClick = () => {
    setShowNotification(false);
  }
*/
  const solutionId = params.id;

  // Find the selected solution data from the solutionsData array based on the solutionId
  const selectedSolution = solutionsData.solutions.find(
    (solution) => solution.id === parseInt(solutionId)
  );

  if (!selectedSolution) {
    // Handle the case when the solution is not found
    return <div>Solution not found</div>;
  }

  const { title, sections } = selectedSolution;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Solution',
    name: 'Info Gain Consulting' + title + "Solution",
    description: sections[0].content,
  }

  return (
    <main className="flex flex-col">
       <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="relative overflow-hidden md:h-[300px]">
        <Image
          src={SolutionHero}
          className="w-full object-cover object-center"
          alt="Hero Section Image"
          quality={100}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacitypage to-transparent"></div>
        <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
          <h3 className="uppercase md:text-3xl lg:text-4xl font-extrabold">Our Solutions</h3>
        </div>
      </div>
      <div className="relative flex flex-col pb-10">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top left, rgba(57, 75, 144, 0.15), rgba(0, 0, 0, 0))' }}></div>
        <Breadcrumb title={title} />
        <SectionHeader text={title} />
        <div className="flex flex-col lg:flex-row px-5 md:px-10 lg:px-20">
          <SolutionsContent  sections={sections}/>
          <div className="flex flex-col justify-center items-center lg:w-2/5">
            <Image
              src={SolutionSVG}
              className="lg:w-full"
              height={360}
              width={460}
              alt="Solution Page Svg"
              quality={100}
            />
            <div className="pt-7 px-4 w-full group/button">
              <Link /*onClick={()=>setShowContact(true)}*/ href="/#contact" className="flex flex-row justify-center py-2 px-10 md:px-20 bg-transparent hover:bg-primary border-2 border-primary text-primary group-hover/button:text-white group-hover/button:font-semibold rounded-md relative">
                Request a Demo
                <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-primary group-hover/button:stroke-white" />
              </Link>
            </div>
            <BackButton />
          </div>
        </div>
      </div>
      {/*showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit}/>*/}
      {/*showNotification && <MessageNotification handleCloseClick={handleCloseClick} />*/}
    </main>
  );
}
