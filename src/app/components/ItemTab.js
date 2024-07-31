"use client"
import React from 'react'
import { motion } from "framer-motion"

export default function ItemTab({Component, title, description, index}) {
  return (
    <motion.div 
        key={index}
        whileHover={{y:-5, originX: 0,}}
        transition={{type: 'spring', stiffness: 300}}
        className='flex flex-col lg:flex-row items-center text-center lg:text-left bg-white shadow-xl rounded-lg z-10 border cursor-pointer group hover:transition ease-in'>
        <div className='flex items-center justify-center w-full lg:h-full lg:w-1/6 bg-primary text-white rounded-t-lg lg:rounded-tr-none lg:rounded-tl-lg lg:rounded-bl-lg p-5'>
            {Component && <Component className={'h-8 w-8 stroke-white'}/>}
        </div>
        <div className='flex flex-col justify-center px-2 py-2'>
            <h3 className='text-lg font-semibold text-primary'>{title}</h3>
            <p className='md:hidden md:group-hover:block'>{description}</p>
        </div> 
    </motion.div>
  )
}
