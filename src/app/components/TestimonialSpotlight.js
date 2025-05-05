// src/app/components/TestimonialSpotlight.js
"use client"
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from './SectionHeader';
import { Quote } from 'lucide-react';

export default function TestimonialSpotlight({ clients }) {
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  
  // Number of logos to show at once (responsive)
  const getVisibleCount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1280) return 5; // xl
      if (window.innerWidth >= 1024) return 4; // lg
      if (window.innerWidth >= 768) return 3; // md
      if (window.innerWidth >= 640) return 2; // sm
      return 1; // xs
    }
    return 2; // Default for server-side rendering
  };
  
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      setVisibleCount(getVisibleCount());
    };
    
    // Set initial value
    setVisibleCount(getVisibleCount());
    
    // Add event listener
    window.addEventListener('resize', handleResize);
    
    // Auto-scroll the carousel
    const carouselInterval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        (prevIndex + 1) % (clients.length - visibleCount + 1 || 1)
      );
    }, 3000);
    
    // Auto-change featured testimonial
    const featuredInterval = setInterval(() => {
      setFeaturedIndex((prevIndex) => 
        (prevIndex + 1) % clients.length
      );
    }, 8000);
    
    // Clean up
    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(carouselInterval);
      clearInterval(featuredInterval);
    };
  }, [clients.length, visibleCount]);

  return (
    <div className="py-16 bg-gray-50">
      <SectionHeader text="Client Success Stories" />
      
      {/* Featured Testimonial */}
      <div className="px-10 lg:px-20">
        <AnimatePresence mode="wait">
          <motion.div 
            key={featuredIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
            className="bg-white rounded-xl shadow-xl p-8 mb-16 max-w-5xl mx-auto relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 text-primary/5 -translate-y-8 translate-x-8">
              <Quote className="w-full h-full" />
            </div>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 w-32 h-32 md:w-40 md:h-40 bg-white rounded-lg p-4 shadow-md flex items-center justify-center z-10">
                <Image 
                  src={clients[featuredIndex].logo}
                  alt={clients[featuredIndex].name}
                  width={120}
                  height={120}
                  className="object-contain"
                />
              </div>
              
              <div className="flex-1 z-10">
                <p className="text-lg md:text-xl italic font-medium text-gray-700">
                &quot;{clients[featuredIndex].testimonial}&quot;
                </p>
                <div className="mt-4 flex flex-col">
                  <span className="text-primary font-bold">
                    {clients[featuredIndex].testimonialAuthor}
                  </span>
                  <span className="text-gray-500 text-sm">
                    {clients[featuredIndex].name}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Client Logo Carousel */}
      <div className="px-10 lg:px-20">
        <h3 className="text-center text-xl font-semibold text-primary mb-8">Trusted by Leading Organizations</h3>
        <div className="relative overflow-hidden">
          <div className="flex items-center justify-center">
            <motion.div
              className="flex items-center gap-8 py-6"
              animate={{ x: -currentIndex * (180) }}
              transition={{ ease: "easeInOut", duration: 0.5 }}
            >
              {clients.map((client, index) => (
                <div 
                  key={index} 
                  className={`flex-shrink-0 w-40 h-24 bg-white p-4 rounded-lg shadow-md flex items-center justify-center transition-all duration-300 ${featuredIndex === index ? 'ring-2 ring-primary scale-110' : 'hover:scale-105'}`}
                  onClick={() => setFeaturedIndex(index)}
                >
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={100}
                    height={50}
                    className="object-contain max-h-full" 
                  />
                </div>
              ))}
            </motion.div>
          </div>
          
          {/* Navigation dots */}
          <div className="flex justify-center mt-6 gap-2">
            {[...Array(Math.max(0, clients.length - visibleCount + 1))].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 w-2 rounded-full transition-all ${
                  currentIndex === index ? 'bg-primary w-4' : 'bg-gray-300'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}