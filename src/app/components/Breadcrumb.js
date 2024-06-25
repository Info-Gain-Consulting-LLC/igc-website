"use client"
import React from 'react';
import Link from 'next/link';
import ChevronRight from '../assets/ChevronRight';
import { usePathname } from 'next/navigation';

const Breadcrumb = ({title}) => {
  const pathname = usePathname()
  const pathParts = pathname.split('/').filter(part => part !== '');

  const capitalizeFirstLetter = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
  };

  return (
    <nav className="py-5 px-4 md:px-16 lg:px[110px] lg:py-2 z-10">
      <ol className="list-none flex items-center text-xs md:text-base lg:text-lg text-primary overflow-auto">
        <li>
          <Link className='font-semibold hover:text-black' href="/">Home</Link> {/* Home link */}
        </li>
        {pathParts.map((part, index) => (
          <React.Fragment key={index}>
            <li className="mx-1 md:mx-2">
              <ChevronRight className='h-4 w-4 stroke-primary rotate-180' />
            </li>
            <li>
              <Link href={'/' + pathParts.slice(0, index + 1).join('/')} className='font-medium text-black hover:text-primary'>
                {capitalizeFirstLetter(part)}
              </Link>
            </li>
          </React.Fragment>
        ))}
        {title &&
         <div className='flex items-center'>
          <li className="mx-2">
            <ChevronRight className='h-4 w-4 stroke-primary rotate-180' />
          </li>
          <li>
            <span className='text-black'>{title}</span> {/* Solution title */}
           </li>
         </div>
        }
      </ol>
    </nav>
  );
};

export default Breadcrumb;
