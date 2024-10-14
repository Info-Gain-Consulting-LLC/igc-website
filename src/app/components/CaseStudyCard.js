import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

export default function CaseStudyCard({ image, title, description, link }) {
  return (
    <div className="relative flex flex-col justify-center items-center rounded-2xl bg-white group overflow-hidden h-[300px] lg:h-[500px] p-5 shadow-xl">
      <Image 
        src={image}
        alt="Case Study Image"
        fill
        quality={100}
        className="transition-transform duration-300 ease-in-out transform group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center gap-2 md:gap-5 p-8">
        <h3 className="font-bold text-white text-center text-base md:text-2xl lg:text-4xl">{title}</h3>
        <p className="font-medium text-white text-center mt-2 text-sm md:text-lg lg:text-xl">{description}</p>
        <Link className='py-3 px-4 md:px-8 text-sm md:text-base font-medium bg-white hover:bg-primary hover:text-white rounded-xl' href={link}>
            Read More
        </Link>
      </div>
    </div>
  );
}
