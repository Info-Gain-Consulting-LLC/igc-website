import Image from 'next/image'
import React from 'react'

export default function TeamCard({image, name, jobTitle}) {
  return (
    <div className='flex flex-col justify-center text-center lg:h-[500px] z-50 shadow-xl'>
        <Image 
            src={image}
            alt="Team Member Photo"
            fill
            quality={100}
            className="transition-transform duration-300 ease-in-out transform group-hover:scale-110"
      />
      <div>
        <h2 className='text-primary font-bold text-2xl'>{name}</h2>
        <h3 className='text-black font-semibold text-xl'>{jobTitle}</h3>
      </div>
    </div>
  )
}
