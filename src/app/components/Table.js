"use client"
import React, { useState } from 'react';
import Pagination from './Pagination';
import Spinner from './Spinner';
import Image from 'next/image';
import Empty from '../assets/nodata.svg'
import Link from 'next/link';
import { motion } from "framer-motion"

export default function Table({ data, pageSize}) {
  const [currentPage, setCurrentPage] = useState(1);

  const handlePageChange = page => {
    setCurrentPage(page);
    };
  
  if (!data || data === null) {
    return (
      <div className="flex justify-center items-center">
        <Spinner className="h-20 w-20 stroke-primary" />
      </div>
    );
  }
  if (data.length === 0) {
    return (
      <div className="flex flex-col justify-center items-center">
        <Image 
            src={Empty}
            alt="No Data SVG"
            width={250}
            quality={250}
        />
        <h2 className='p-5 text-xl text-primary font-semibold'>No Open Positions Available</h2>
      </div>
    );
  }

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, data.length);
  const currentPageData = data.slice(startIndex, endIndex);

  return (
    <motion.div 
      className="w-full relative overflow-x-auto pb-5"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, delay: 0.2 }}
      >
      <div >
        <table className="min-w-full  divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
                <th
                  className="px-6 py-3 text-left text-sm font-semibold text-primary uppercase tracking-wider"
                >
                  No.
                </th>
                <th
                  className="px-6 py-3 text-left text-sm font-semibold text-primary uppercase tracking-wider"
                >
                  Job Title
                </th>
                <th
                  className="px-6 py-3 text-left text-sm font-semibold text-primary uppercase tracking-wider"
                >
                  Location
                </th>
                <th
                  className="px-6 py-3 text-left text-sm font-semibold text-primary uppercase tracking-wider"
                >
                  Application Deadline
                </th>
                <th
                  className="px-6 py-3 text-left text-sm font-semibold text-primary uppercase tracking-wider"
                >
                  Details
                </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200 text-sm">
            {currentPageData.map((item, index) => (
              <tr key={index} className={index % 2 === 0 ? 'cursor-pointer text-white bg-primary/70' : 'cursor-pointer bg-white'}>
                  <td key={index} className="px-6 py-4 text-wrap whitespace-nowrap">
                    {item.id}
                  </td>
                  <td key={index} className="px-6 py-4 text-wrap whitespace-nowrap">
                    {item.title}
                  </td>
                  <td key={index} className="px-6 py-4 text-wrap whitespace-nowrap">
                    {item.location}
                  </td>
                  <td key={index} className="px-6 py-4 text-wrap whitespace-nowrap">
                    {item.applicationDeadline}
                  </td>
                  <td key={index} className="px-6 py-4 text-wrap whitespace-nowrap">
                    <Link href={`/careers/${item.id}`} className={index % 2 === 0 ?'hover:text-black font-semibold' : 'hover:text-primary font-semibold'}>
                        View Details
                    </Link>
                  </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="flex lg:fixed gap-3 items-center text-neutral-600 font-medium select-none">
        <Pagination
          pageSize={pageSize}
          totalCount={data.length}
          currentPage={currentPage}
          onPageChange={handlePageChange}
            />
        </div>
    </motion.div>
  );
}
