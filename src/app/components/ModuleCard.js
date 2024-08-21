"use client"
import React, { useState } from 'react'
import { motion, AnimatePresence } from "framer-motion"

export default function ModuleCard({ id, title, Component, content }) {
    const [selectedId, setSelectedId] = useState(null)

    return (
        <>
            <motion.div 
                layoutId={id} 
                onClick={() => setSelectedId(id)}
                className='flex flex-col justify-center items-center text-center rounded-xl shadow-lg bg-white hover:bg-primary group cursor-pointer p-4'
            >
                {Component && <Component className={'h-12 w-12 stroke-primary stroke-1 group-hover:stroke-white'} />}
                <motion.h2 className='text-lg font-semibold text-primary group-hover:text-white mt-4'>{title}</motion.h2>
            </motion.div>
            <AnimatePresence>
                {selectedId && (
                    <motion.div 
                        layoutId={selectedId} 
                        className='fixed inset-0 max-h-screen z-50 flex items-center justify-center p-4 bg-black bg-opacity-5'
                    >
                        <motion.div className='bg-white rounded-xl shadow-lg p-8 relative max-w-3xl w-full max-h-screen overflow-auto'>
                            <div className='sticky top-0 bg-white z-10 flex justify-between items-center mb-4'>
                                <div className='flex gap-4 items-center'>
                                    {Component && <Component className={'h-12 w-12 stroke-primary'} />}
                                    <motion.h2 className='text-xl font-bold'>{title}</motion.h2>
                                </div>
                                <motion.button 
                                    onClick={() => setSelectedId(null)} 
                                    className='bg-primary hover:bg-black text-white px-2 rounded-full'
                                >
                                    &times;
                                </motion.button>
                            </div>
                            <div 
                                className='text-primary font-medium list-disc'
                                dangerouslySetInnerHTML={{ __html: content }} 
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
