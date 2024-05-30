"use client"
import React from 'react'
import { motion } from "framer-motion"

export default function SolutionsContent({sections , className}) {
  return (
    <motion.div 
            className= {`z-20 p-5 text-center md:text-left ${className} `}
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.2 }}
          >
            {sections.map((section, index) => {
              switch (section.type) {
                case 'paragraph':
                  return <p className='text-primary font-medium py-2 md:text-justify' key={index} dangerouslySetInnerHTML={{ __html: section.content }} />;
                case 'heading':
                  const Heading = `h${section.level}`;
                  return <motion.div 
                          key={index}
                          initial={{ opacity: 0 ,x:-100 }}
                          whileInView={{ opacity: 1, x:0 }}
                          transition={{ duration: 1.5, delay: 0.2 }}>
                            <Heading key={index} className='font-bold text-black text-xl py-2'>{section.content}</Heading>
                          </motion.div>;
                case 'list':
                  return (
                    <ul key={index}>
                      {section.items.map((item, itemIndex) => (
                        <li className='text-primary font-medium' key={itemIndex}> {item}</li>
                      ))}
                    </ul>
                  );
                default:
                  return null;
              }
            })}
          </motion.div>
  )
}
