import React from 'react';
import { notFound } from 'next/navigation';
import Image from "next/image";
import SolutionHero from "../../../../public/Images/solutions.jpg";
import SectionHeader from "../../components/SectionHeader";
import solutionsData from "../../data/solutions.json";
import Breadcrumb from '@/app/components/Breadcrumb';
import { WEBSITE_HOST_URL } from '@/app/lib/constants';
import SolutionsContent from '@/app/components/SolutionsContent';
import RequestDemo from '@/app/components/RequestDemo';

export async function generateMetadata(props) {
  const params = await props.params;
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
        siteName: 'Info Gain Consulting',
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
      alternates: {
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
      siteName: meta.title,
      images: [
        {
          url: meta.image,
        }
      ]
    },
    twitter: {
      title: meta.title,
      description: meta.description,
      images: [meta.image],
      card: 'summary_large_image',
    },
    alternates: {
      canonical: WEBSITE_HOST_URL
    }
  };
}

export default async function Page(props) {
  const params = await props.params;
  const solutionId = params.id;

  // Find the selected solution data from the solutionsData array based on the solutionId
  const selectedSolution = solutionsData.solutions.find(
    (solution) => solution.id === parseInt(solutionId)
  );

  if (!selectedSolution) {
    // Handle the case when the solution is not found
    notFound();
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
          <SolutionsContent  sections={sections} className={'lg:w-3/5'}/>
          <RequestDemo />
        </div>
      </div>
    </main>
  );
}
