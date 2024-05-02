import Image from "next/image"
import Link from "next/link"
import Logo from "./igclogo.svg"

export default function Navbar() {
  return (
    <nav className="flex justify-center items-center">
        <Link href="/" className="p-5">
          <Image 
              src={Logo}
              alt="Info Gain Consulting Logo"
              width={200}
              quality={100}
          />
        </Link>
    </nav>
  )
}
