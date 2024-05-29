"use client"
import React from 'react'
import { motion } from "framer-motion"

export default function JobDetailsHeader({selectedJob}) {
  return (
    <motion.div 
        className='flex flex-col px-5 gap-5 text-primary font-medium'
        initial={{ opacity: 0 ,x:-100 }}
        whileInView={{ opacity: 1, x:0 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        >
        <h3><span className='font-semibold text-black'>Location:</span> {selectedJob.location}</h3>
        <h3><span className='font-semibold text-black'>Application Deadline:</span> {selectedJob.applicationDeadline}</h3>
    </motion.div>
  )
}
