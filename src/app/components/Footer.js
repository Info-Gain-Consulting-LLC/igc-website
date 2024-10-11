import Image from "next/image"
import Link from "next/link";
import Logo from "./igclogowhite.svg"
import LinkedIn from "../assets/LinkedIn";
import Facebook from "../assets/Facebook";
import Youtube from "../assets/Youtube";
import X from "../assets/X";

export default function Footer() {
  return (
    <footer className="flex flex-col justify-center bg-primary">
        <div className="p-10 flex flex-col md:flex-row  justify-between  lg:justify-center  items-center  lg:gap-40 2xl:gap-72">
            <div>
                <Link href="/" className="p-5">
                    <Image 
                        src={Logo}
                        alt="Info Gain Consulting Logo"
                        width={200}
                        quality={100}
                    />
                </Link>
                
            </div>
            <div className="flex flex-col items-center py-5 md:py-0 text-white">
                <h3 className="p-2 font-bold text-lg uppercase text-black">Quick Links</h3>
                <Link href="/" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Home</Link>
                <Link href="https://infogainconsulting.com/" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">About Us</Link>
                <Link href="/#solutions" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Our Solutions</Link>
                <Link href="/careers" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Careers</Link>
                <Link href="/casestudies" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Case Studies</Link>
                <Link href="/privacypolicy" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Privacy Policy</Link>
            </div>
            <div className="flex flex-col items-center text-white">
                <h3 className="p-2 font-bold text-lg uppercase text-black">Address</h3>
                <Link className="text-center hover:text-black" href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA">Parkside Villas<br/>Muthaiga North Road<br/>Nairobi, Kenya</Link>
                <p>Contact: <Link href="tel:+254727140583" className=" hover:text-black hover:border-b-2 hover:border-b-white">+254-727-140-583</Link></p>
                <Link href="mailto:enquiries@infogainconsulting.com" className=" hover:text-black hover:font-medium ">enquiries@infogainconsulting.com</Link>
                <Link className="pt-2 text-center hover:text-black " href="https://www.google.com/maps/place/1751+Pinnacle+Dr+6th+floor,+Tysons,+VA+22102,+USA/@38.9210906,-77.2285495,17z/data=!3m1!4b1!4m6!3m5!1s0x89b64aee2393f941:0x4d7545b2bed6785a!8m2!3d38.9210906!4d-77.2285495!16s%2Fg%2F11mbng9xds?entry=ttu&g_ep=EgoyMDI0MTAwOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener">1751 Pinnacle Dr 6th Floor<br/>Mclean, VA 22102-4903. USA</Link>
                <p>Contact: <Link href="tel:+1-703-755-0821 " className=" hover:text-black hover:border-b-2 hover:border-b-white">+1-703-755-0821 </Link></p>
            </div>
        </div>
        <div className="flex flex-col md:flex-row justify-center relative">
            <div className="relative z-10">
                <p className="p-5 text-center"> &copy;2024 Info Gain Consulting. All Rights Reserved </p> 
            </div>
            <div className=" flex items-center justify-center gap-1">
                <LinkedIn className={'h-5 w-5 fill-black hover:fill-white hover:stroke-white cursor-pointer'}/> 
                {/*<Facebook className={'h-5 w-5 fill-black hover:fill-white hover:stroke-white cursor-pointer'}/>*/}
                <Youtube className={'h-5 w-5 fill-black hover:fill-white hover:stroke-white cursor-pointer'}/> 
                <X className={'h-4 w-4 fill-black hover:fill-white hover:stroke-white cursor-pointer'}/> 
            </div>
            <div className="absolute top-0 left-0 right-0 h-1 z-0">
                <div className="h-full bg-gradient-to-r from-transparent via-white to-transparent"></div>
            </div>
</div>
    </footer>
  )
}
