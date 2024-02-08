import Image from "next/image";
import Logo from "./IGC Icon.png"
import NotificationImage from "../../../public/Images/notification.jpg"
import { useRouter } from 'next/router';

export default function MessageNotification() {
    const router = useRouter();
    const handleClick = () => {
        // Navigate to the homepage
        router.push('/');
      };
  return (
    <div className="rounded-3xl">
        <div className="bg-primary">
            <h3 className="">Thank you for reaching out to Info Gain Consulting!</h3>
            <p>Your message has been received and is being routed to our expert team. We'll get back to you shortly to address your inquiry. In the meantime, feel free to explore more about our services on our website. We appreciate your interest in partnering with us for your IT consulting needs</p>
            <div className="pt-7 group/button w-12">
                <button className="flex flex-row justify-center py-2 px-20 bg-transparent hover:bg-white border-2 border-white text-white group-hover/button:text-primary group-hover/button:font-semibold rounded-md relative"
                    onClick={handleClick}
                >Back to Browsing 
                <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-white group-hover/button:stroke-primary" /></button>
            </div>
        </div>
        <div>
            <Image
                src={NotificationImage}
                className="w-full"
                height={500}
                width={1440}
                alt="Hero Section Image"
                quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacity to-transparent"></div>
            <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
                <Image 
                src={Logo}
                alt="Info Gain Consulting Logo"
                width={150}
                quality={100}
                />
            </div>
        </div>
    </div>
  )
}
