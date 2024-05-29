import React from 'react';
import ChevronRight from '../assets/ChevronRight';

export default function Pagination({ currentPage, totalCount, onPageChange, pageSize }) {
  const totalPages = Math.ceil(totalCount / pageSize);
  let disabled
  const handleClickPrev = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleClickNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  return (
    <div className="flex items-center justify-center mt-6 ">
      <button
        onClick={handleClickPrev}
        disabled={currentPage === 1}
        className={`mr-2 p-1 rounded-full bg-transparent  focus:outline-none group ${disabled=currentPage === 1 ? 'hover:bg-transparent':'hover:bg-primary'}`}
      >
        <ChevronRight className={`w-5 h-5 ${disabled=currentPage === 1 ? 'stroke-neutral-400':'stroke-primary group-hover:stroke-white'}`} />
      </button>
      <div className='py-1 px-3 mx-3 bg-primary text-white text-sm font-semibold rounded-full'>
          {currentPage}
      </div>
      <button
        onClick={handleClickNext}
        disabled={currentPage === totalPages}
        className={`ml-2 p-1 rounded-full bg-transparent  group focus:outline-none ${disabled=currentPage === totalPages ? 'hover:bg-transparent':'hover:bg-primary'}`}
      >
        <ChevronRight className={`w-5 h-5 rotate-180 ${disabled=currentPage === totalPages ? 'stroke-neutral-400':'stroke-primary group-hover:stroke-light'}`} />
      </button>
    </div>
  );
}
