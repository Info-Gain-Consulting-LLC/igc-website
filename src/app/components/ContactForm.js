import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import ChevronRight from "../assets/ChevronRight";
import Email from "../assets/Email";
import Message from "../assets/Message";
import Organization from "../assets/Organization";
import Phone from "../assets/Phone";
import Profile from "../assets/Profile";

export default function ContactForm({ onFormSubmit }) {
    const form =useRef()
    const handleSubmit = (e) => {
      e.preventDefault();
      emailjs.sendForm('service_qfsc7ak', 'template_yg3o6gc', form.current, 'iQOn9Wowuko5GvTQB')
      .then((result) => {
          console.log(result.text);
      }, (error) => {
          console.log(error.text);
      });

      e.target.reset()
      onFormSubmit();
    };
  return (
    <div className="flex flex-col">
        <form ref={form} id="contact" className="flex flex-col py-4 px-5 lg:px-32 font-medium text-primary" onSubmit={handleSubmit} action="">
          <label className="text-black" htmlFor="">First Name</label>
          <div className="relative">
            <input className="border rounded-lg border-primary p-2 pl-8 w-full" name="firstname" type="text" placeholder="Jane" required/>
            <Profile className="absolute left-2 top-1/2 transform -translate-y-1/2 h-5 w-5 stroke-primary" />
          </div>
          <label className="pt-2 text-black" htmlFor="">Last Name</label>
          <div className="relative">
            <input className="border rounded-lg border-primary p-2 pl-8 w-full" name="lastname" type="text" placeholder="Doe" required/>
            <Profile className="absolute left-2 top-1/2 transform -translate-y-1/2 h-5 w-5 stroke-primary" />
          </div>
          <label className="pt-2 text-black" htmlFor="">Organization</label>
          <div className="relative">
            <input className="border rounded-lg border-primary p-2 pl-8 w-full" name="organization" type="text" placeholder="Info Gain Consulting"/>
            <Organization className="absolute left-2 top-1/2 transform -translate-y-1/2 h-5 w-5 stroke-primary" />
          </div>
          <label className="pt-2 text-black" htmlFor="">Job Title</label>
          <div className="relative">
            <input className="border rounded-lg border-primary p-2 pl-8 w-full" name="title" type="text" placeholder="Project Manager"/>
            <Organization className="absolute left-2 top-1/2 transform -translate-y-1/2 h-5 w-5 stroke-primary" />
          </div>
          <label className="pt-2 text-black" htmlFor="">Email Address</label>
          <div className="relative">
            <input className="border rounded-lg border-primary p-2 pl-8 w-full" name="email" type="email" placeholder="janedoe@igc.com" required/>
            <Email className="absolute left-2 top-1/2 transform -translate-y-1/2 h-5 w-5 stroke-primary" />
          </div>
          <label className="pt-2 text-black" htmlFor="">Phone Number</label>
          <div className="relative">
            <input className="border rounded-lg border-primary p-2 pl-8 w-full" name="phone" type="tel" placeholder="+254712345678" />
            <Phone className="absolute left-2 top-1/2 transform -translate-y-1/2 h-5 w-5 stroke-primary" />
          </div>
          <label className="pt-2 text-black" htmlFor="">Message</label>
          <div className="relative">
            <textarea className="border rounded-lg border-primary pl-8 pt-2 w-full" name="message" placeholder="Message" id="" cols="30" rows="5" required></textarea>
            <Message className="absolute left-2 top-5 transform -translate-y-1/2 h-5 w-5 stroke-primary" />
          </div>
          <div className="pt-7 group/button w-12">
                <button type="submit" className="flex flex-row justify-center py-2 px-20 bg-primary hover:bg-white border-2 border-primary text-white group-hover/button:text-primary group-hover/button:font-semibold rounded-md relative">Send 
                <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-white group-hover/button:stroke-primary" /></button>
            </div>
        </form>
      </div>
  )
}
