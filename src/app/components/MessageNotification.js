import Image from "next/image";
import Logo from "./IGC Icon.png"
import NotificationImage from "../../../public/Images/notification.jpg"
import ChevronRight from "../assets/ChevronRight";
import Close from "../assets/Close";
import { motion } from "framer-motion"

export default function MessageNotification({handleCloseClick}) {
    
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-gray-900 bg-opacity-50 z-50">
    <motion.div 
        className="px-5 lg:px-20 xl:px-64 py-10 md:py-20 xl:min-h-[640px] flex flex-col md:flex-row rounded-[20px] text-white text-center"
        initial={{ opacity: 0 ,y:-100 }}
        whileInView={{ opacity: 1, y:0 }}
        transition={{ duration: 1.5, delay: 0.2 }}
        >
        <div className="px-5 lg:px-12 xl:px-24 py-5 md:py-10 md:w-1/2 flex flex-col justify-center items-center bg-primary  rounded-tl-[20px] rounded-tr-[20px] md:rounded-tr-none md:rounded-bl-[20px]">
            <h3 className=" py-5 text-xl md:text-2xl lg:text-3xl font-bold">Thank you for reaching out to Info Gain Consulting!</h3>
            <p className=" text-sm">Your message has been received and is being routed to our expert team. We&apos;ll get back to you shortly to address your inquiry. In the meantime, feel free to explore more about our services on our website. We appreciate your interest in partnering with us for your IT consulting needs</p>
            <div className="pt-7 group/button">
                <button className="flex flex-row justify-center py-2 px-10 md:px-20 bg-transparent hover:bg-white border-2 border-white text-white group-hover/button:text-primary group-hover/button:font-semibold rounded-md relative"
                    onClick={handleCloseClick}
                >Back to Browsing 
                <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-white group-hover/button:stroke-primary" /></button>
            </div>
        </div>
        <div className="relative md:w-1/2 rounded-bl-[20px] md:rounded-bl-none md:rounded-tr-[20px] rounded-br-[20px]">
            <Image
                src={NotificationImage}
                className="w-full h-full rounded-bl-[20px] md:rounded-bl-none md:rounded-tr-[20px] rounded-br-[20px]"
                height={500}
                width={1440}
                alt="Hero Section Image"
                quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacity to-transparent rounded-bl-[20px] md:rounded-bl-none md:rounded-tr-[20px] rounded-br-[20px]"></div>
            <div className="absolute top-5 md:top-10 right-2 md:right-1/4 transform -translate-y-1/2 text-white z-10 p-\ md:p-4">
                <Image 
                className="w-20 md:w-[150px]"
                src={Logo}
                alt="Info Gain Consulting Logo"
                width={150}
                quality={100}
                />
            </div>
            <div className="absolute top-5 -right-2 transform -translate-y-1/2 text-white z-10 p-\ md:p-4">
                <button onClick={handleCloseClick}>
                <Close className="h-6 w-6 stroke-primary hover:fill-white opacity-0 md:opacity-100 cursor-pointer" />
                </button>
            </div>
        </div>
    </motion.div>
    </div>
  )
}
