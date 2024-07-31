"use client"
import React, { useState } from 'react';
import ChevronRight from '../assets/ChevronRight';
import { motion } from "framer-motion"

const FAQ = ({ items }) => {
  // State to manage open/close state of each FAQ item
  const [openIndex, setOpenIndex] = useState(null);

  // Function to toggle the open/close state of an FAQ item
  const toggleItem = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center gap-5">
      {items.map((item, index) => (
        <div key={index} className="">
          {/* Question section */}
          <motion.div
            whileHover={{y:-5, originX: 0,}}
            transition={{type: 'spring', stiffness: 300}} 
            className="flex justify-between w-full p-2 my-2 border border-primary rounded-lg"
            onClick={() => toggleItem(index)}
            role="button"
            tabIndex={0}
          >
            <h3 className='text-primary font-medium'>{item.question}</h3>
            <span>
            {openIndex === index ?
                <ChevronRight className={'right-2 top-2.5 h-6 w-6 stroke-primary rotate-90'}/> 
                : 
                <ChevronRight className={'right-2 top-2.5 h-6 w-6 stroke-primary -rotate-90'}/>}
             </span>
          </motion.div>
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
