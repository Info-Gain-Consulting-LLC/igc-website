import Image from "next/image"
import Link from "next/link";
import Logo from "./IGC Icon.png"

export default function Footer() {
  return (
    <footer className="flex flex-col justify-center bg-primary">
        <div className="p-10 flex flex-col md:flex-row  justify-between  md:justify-evenly  items-center">
            <div className="relative bg-white hover:bg-gradient-to-tl from-primaryopacity to-transparent px-10 rounded-md">
                <Link href="/" className="p-5">
                    <Image 
                        src={Logo}
                        alt="Info Gain Consulting Logo"
                        width={150}
                        quality={100}
                    />
                </Link>
                
            </div>
            <div className="flex flex-col items-center py-5 md:py-0 text-white">
                <h3 className="p-2 font-bold text-lg uppercase text-black">Quick Links</h3>
                <Link href="/" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Home</Link>
                <Link href="https://infogainconsulting.com/" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">About Us</Link>
                <Link href="/#solutions" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Our Solutions</Link>
                <Link href="/privacypolicy" className="p-1 hover:text-black hover:border-b-2 hover:border-b-white hover:font-semibold">Privacy Policy</Link>
            </div>
            <div className="flex flex-col items-center text-white">
                <h3 className="p-2 font-bold text-lg uppercase text-black">Address</h3>
                <Link className="text-center hover:text-black" href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA">Parkside Villas, No 39<br/>Muthaiga North Road<br/>Nairobi, Kenya</Link>
                <p>Contact: <Link href="tel:+254727140583" className=" hover:text-black hover:border-b-2 hover:border-b-white">+254-727-140-583</Link></p>
                <Link className="pt-2 text-center hover:text-black " href="https://goo.gl/maps/GtnJWJHzQ7iSVQFW6" target="_blank" rel="noopener">1640 Boro Pl #502<br/>Mclean, VA 22102. USA</Link>
                <p>Contact: <Link href="tel:+1-703-755-0821 " className=" hover:text-black hover:border-b-2 hover:border-b-white">+1-703-755-0821 </Link></p>
            </div>
        </div>
        <div className="flex justify-center relative">
            <div className="relative z-10">
                <p className="p-5 text-center"> &copy;2024 Info Gain Consulting. All Rights Reserved </p> 
            </div>
            <div className="absolute top-0 left-0 right-0 h-1 z-0">
                <div className="h-full bg-gradient-to-r from-transparent via-white to-transparent"></div>
            </div>
</div>

    </footer>
  )
}
