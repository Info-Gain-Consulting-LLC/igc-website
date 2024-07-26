"use client"
import React from 'react'
import { motion, AnimatePresence } from "framer-motion"

export default function ModuleCard({id, title, Component,content}) {
    const [selectedId, setSelectedId] = useState(null)
  return (
    <>
        <motion.div 
            layoutId={id} 
            onClick={() => setSelectedId(id)}
            className='flex flex-col rounded-xl shadow-lg bg-white hover:bg-primary group'
            >
            {Component && <Component className={'h-12 w-12 stroke-primary group-hover:stroke-white'}/>}
            <motion.h2 className='text-xl font-bold text-primary group-hover:text-white'>{title}</motion.h2>
        </motion.div>
        <AnimatePresence>
            {selectedId && (
                <motion.div layoutId={selectedId} className='flex flex-col rounded-xl shadow-lg bg-white hover:bg-primary group'>
                <div className='flex gap-10 text-xl font-bold text-primary'>
                    {Component && <Component className={'h-12 w-12 stroke-primary group-hover:stroke-white'}/>}
                    <motion.h2 className=''>{title}</motion.h2>
                </div>
                <motion.button onClick={() => setSelectedId(null)} />
                <p>{content}</p>
                </motion.div>
            )}
        </AnimatePresence>
    </>
  )
}
