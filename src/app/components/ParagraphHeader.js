"use client"
import React from 'react'
import { motion } from "framer-motion"

export default function ParagraphHeader({text}) {
  return (
    <motion.h2
        className='font-bold text-black text-xl py-2'
        initial={{ opacity: 0 ,x:-100 }}
        whileInView={{ opacity: 1, x:0 }}
        transition={{ duration: 1.5, delay: 0.2 }}
    >
     {text}
    </motion.h2>
  )
}
