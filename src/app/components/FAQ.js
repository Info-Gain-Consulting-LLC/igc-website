import React, { useState } from 'react';
import { ChevronLeft } from '../Assets';

const FAQ = ({ items }) => {
  // State to manage open/close state of each FAQ item
  const [openIndex, setOpenIndex] = useState(null);

  // Function to toggle the open/close state of an FAQ item
  const toggleItem = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="">
      {items.map((item, index) => (
        <div key={index} className="">
          {/* Question section */}
          <div
            className="flex justify-between w-full p-2 my-5 border border-primary rounded-lg"
            onClick={() => toggleItem(index)}
            role="button"
            tabIndex={0}
          >
            <h3 className='text-primary font-medium'>{item.question}</h3>
            <span>
            {openIndex === index ?
                <ChevronLeft className={'right-2 top-2.5 h-6 w-6 stroke-primary rotate-90'}/> 
                : 
                <ChevronLeft className={'right-2 top-2.5 h-6 w-6 stroke-primary -rotate-90'}/>}
             </span>
          </div>
          {/* Answer section (conditionally rendered based on open/close state) */}
          {openIndex === index && (
            <div className="shadow-lg rounded-lg px-5 pb-5">
              <p>{item.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default FAQ;
