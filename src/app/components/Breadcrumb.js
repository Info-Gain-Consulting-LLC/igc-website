import React from 'react';
import Link from 'next/link';
import ChevronRight from '../assets/ChevronRight';

const Breadcrumb = ({ title }) => {
  return (
    <nav className="px-4 md:px-16 lg:px-[110px] py-2 z-10">
      <ol className="list-none flex items-center text-lg text-primary">
        <li>
          <Link className='font-semibold hover:text-black' href="/">Solutions</Link> {/* Home link */}
        </li>
        <li className="mx-2">
          <ChevronRight className='h-4 w-4 stroke-primary rotate-180' />
        </li>
        <li>
          <span className='text-black'>{title}</span> {/* Solution title */}
        </li>
      </ol>
    </nav>
  );
};

export default Breadcrumb;
