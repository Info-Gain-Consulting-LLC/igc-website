"use client"
import React from 'react'
import { motion } from "framer-motion"

export default function SectionHeader({text, className}) {
  return (
    <motion.div 
      className="z-10"
      initial={{ opacity: 0 ,x:-100 }}
      whileInView={{ opacity: 1, x:0 }}
      transition={{ duration: 1.5, delay: 0.2 }}
      >
    <h3 className={`p-5 uppercase font-bold text-2xl lg:text-4xl text-primary relative flex items-center z-10 ${className}`}>
      <span className="pr-2 absolute h-1 lg:h-[5px] w-10 lg:w-20 bg-black left-0"></span>
      <span className="pl-5 md:pl-10 lg:pl-20">{text}</span>
    </h3>
    </motion.div>
  )
}
