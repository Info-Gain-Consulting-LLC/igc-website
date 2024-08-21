"use client"
import React from 'react'
import { motion } from "framer-motion"

export default function FeatureItem({Component, title, description}) {
  return (
    <motion.div 
        initial={{ opacity: 0 ,x:-100 }}
        whileInView={{ opacity: 1, x:0 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        className='flex flex-col text-center md:text-left'
        >
        <div className='flex flex-col md:flex-row  items-center gap-3 md:gap-5'>
            <div className='p-5 rounded-full bg-white hover:bg-primary shadow-lg group'>
                {Component && <Component className={'h-8 w-8 stroke-primary stroke-1 group-hover:stroke-white'}/>}
            </div>
            <h3 className='font-semibold text-primary text-lg'>{title}</h3>
        </div>
        <div className='py-1 md:ml-24 lg:mx-24'>
            <p>{description}</p>
        </div>
    </motion.div>
  )
}
