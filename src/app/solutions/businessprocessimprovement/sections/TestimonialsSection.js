"use client"
import React from 'react';
import { motion } from "framer-motion";
import SectionHeader from '@/app/components/SectionHeader';
import { Quote } from 'lucide-react';
import Image from 'next/image';

export default function TestimonialsSection() {
  const testimonials = [
    {
      quote: "The business process review conducted by Info Gain was comprehensive and insightful. Their team quickly identified key bottlenecks in our operations and provided practical solutions that resulted in a 40% reduction in processing time.",
      author: "John Mwaura",
      position: "Director of Operations",
      company: "KenTrade"
    },
    {
      quote: "Info Gain's consultants demonstrated exceptional expertise in analyzing our complex water management processes. Their recommendations were tailored to our specific needs and have significantly improved our service delivery efficiency.",
      author: "Sarah Mwende",
      position: "Managing Director",
      company: "MOWASSCO"
    },
    {
      quote: "The business process improvement project conducted by Info Gain transformed our case management system. Their thorough approach and attention to detail yielded results that exceeded our expectations.",
      author: "David Kimani",
      position: "Executive Director",
      company: "IPOA"
    }
  ];

  return (
    <section className="py-16 bg-primary/5">
      <div className="px-10 lg:px-20">
        <SectionHeader text="Client Testimonials" />
        
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-xl shadow-lg relative"
            >
              <div className="absolute top-3 right-3 text-primary/10">
                <Quote className="w-10 h-10" />
              </div>
              
              <p className="text-gray-700 italic mb-6 relative z-10">
              &quot;{testimonial.quote}&quot;
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">
                  {testimonial.author.split(' ').map(name => name[0]).join('')}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.author}</h4>
                  <p className="text-sm text-gray-600">{testimonial.position}, {testimonial.company}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex justify-center"
        >
          <div className="bg-white p-8 rounded-xl shadow-lg max-w-3xl text-center">
            <h3 className="text-2xl font-bold text-primary mb-4">Our Commitment to Excellence</h3>
            <p className="text-gray-700">
              At Info Gain Consulting, client satisfaction is our top priority. We take pride in delivering exceptional service and measurable results that drive your business forward. Our team is committed to understanding your unique challenges and developing tailored solutions that exceed your expectations.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}