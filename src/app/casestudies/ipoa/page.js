import React from 'react'

export default function IPOACaseStudy() {
  return (
    <main className='flex flex-col'>
        <div className='flex'>
            <div className='rounded-2xl p-5'>
                <Image 
                    src={image}
                    alt="Case Study Image"
                    fill
                    quality={100}
                    className="transition-transform duration-300 ease-in-out transform hover:scale-110"
                />
            </div>
            <div className='flex flex-col'>
                <p><span>Client:</span>Independent Policing Oversight Authority (IPOA)</p>
                <p><span>Mandate:</span>Independent Policing Oversight Authority (IPOA)</p>
                <p><span>Contracting Agency:</span>Independent Policing Oversight Authority (IPOA)</p>
                <p><span>Client:</span>Independent Policing Oversight Authority (IPOA)</p>
            </div>
        </div>
    </main>
  )
}
