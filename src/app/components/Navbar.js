"use client"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import Logo from "./igclogo.svg"
import Home from "../assets/Home"
import { useRouter } from "next/navigation";
import ChevronRight from "../assets/ChevronRight"
import SolutionsData from '../data/solutions.json'
import { useState, useRef, useEffect } from "react"
import Hamburger from "../assets/Hamburger"
import Close from "../assets/Close"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const router = useRouter();
  const navs = SolutionsData?.solutions;
  const mobileMenuRef = useRef(null);

  const handleHomeClick = () => {
    setShowMobileMenu(false)
    router.push('/')
  }
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  const handleSolutionClick = (navId) => {
    setIsOpen(false)
    setShowMobileMenu(false);
    router.push(`/solutions/${navId}`)
  }

  const dropdownVariants = {
    hidden:{
        opacity: 0,
        y: '-100px',
    },
    visible:{
        opacity: 1,
        y:0,
        transition: {
            when: 'beforeChildren',
            staggerChildren:0.2,
        }
    }
  }

  const navVariants = {
    hidden:{
        opacity:0,
        x:'-100px',
    },
    visible:{
        opacity:1,
        x:0,
        transition:{
           type: "spring",
           stiffness: 300,
        },
    }
  }

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target)) {
        setShowMobileMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <nav className="hidden lg:flex justify-between items-center px-10 xl:px-40 py-6 sticky top-0 z-50 bg-white shadow-md">
          <div className="flex items-center space-x-8 z-40">
              <Home className='h-8 w-8 fill-primary hover:fill-black cursor-pointer' onClick={handleHomeClick} />
              <div className="relative">
                <button
                    type="button"
                    onClick={toggleDropdown}
                    className="flex items-center text-primary hover:text-black bg-transparent focus:outline-none group"
                >
                    Our Solutions
                    {isOpen ?
                        <ChevronRight className={'ml-1 h-5 w-5 stroke-primary group-hover:stroke-black rotate-90'} />
                        :
                        <ChevronRight className={'ml-1 h-5 w-5 stroke-primary group-hover:stroke-black -rotate-90'} />
                    }
                </button>
                {isOpen && (
                    <motion.div
                        variants={dropdownVariants}
                        initial="hidden"
                        animate="visible"
                        className="absolute z-50 mt-2 w-full bg-white rounded-lg shadow-md border border-gray-300">
                        {navs.map((nav, index) => (
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                key={index}
                                onClick={() => handleSolutionClick(nav.id)}
                                className="py-2 px-4 text-primary hover:bg-primary hover:text-white cursor-pointer"
                            >
                                {nav.title}
                            </motion.div>
                        ))}
                    </motion.div>
                )}
              </div>
              <Link className="text-primary hover:text-black" href={'/casestudies'}>Case Studies</Link>
          </div>

          <div className="absolute inset-x-0 flex justify-center">
            <Link href="/" className="p-2">
              <Image 
                  src={Logo}
                  alt="Info Gain Consulting Logo"
                  width={200}
                  quality={100}
              />
            </Link>
          </div>

          <div className="flex items-center space-x-6 z-50">
              <Link className="text-primary hover:text-black" href={'/careers'}>Careers</Link>
              <Link className="text-primary hover:text-black" href={'#'}>The Team</Link>
              <Link className="text-primary hover:text-black" href={'https://infogainconsulting.com/'}>About Us</Link>
          </div>
      </nav>

      {/* Mobile Menu */}
      <div className="block sticky lg:hidden z-50 top-0 right-0 left-0 bg-white py-3 border-b border-neutral-400 w-full">
        <div className="flex items-center justify-between px-3 relative">
            <div>
                {showMobileMenu ? 
                    <Close className="h-8 w-8 stroke-primary" onClick={() => setShowMobileMenu(false)} />
                : 
                    <Hamburger className="h-8 w-8 stroke-primary" onClick={() => setShowMobileMenu(true)} />
                }
            </div>
            <Link className="h-10 w-32 relative" href="/">
                <Image src={Logo} alt="logo" title="Info Gain Consulting" />
            </Link>
        </div>
      </div>

      {/* Mobile Menu Items */}
      {showMobileMenu && (
        <div ref={mobileMenuRef} className="sticky top-0 left-0 z-30 bg-white w-full p-3 shadow-xl rounded-bl-xl">
          <motion.div 
              variants={dropdownVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col py-5 items-start gap-8">
              <button
                  className={`hover:text-black font-semibold text-primary transition-all duration-200 ease-out`}
                  onClick={handleHomeClick}
              >
                  Home
              </button>
              <button
                  className={`flex items-center hover:text-black font-semibold text-primary transition-all duration-200 ease-out`}
                  onClick={toggleDropdown}
              >
                  Our Solutions
                  {isOpen ?
                      <ChevronRight className={'ml-2 h-5 w-5 stroke-primary rotate-90'} />
                      :
                      <ChevronRight className={'ml-2 h-5 w-5 stroke-primary -rotate-90'} />
                  }
              </button>
              {isOpen && (
                  <motion.div
                      variants={dropdownVariants}
                      initial="hidden"
                      animate="visible"
                      className="flex flex-col items-start gap-2">
                      {navs.map((nav, index) => (
                          <motion.div
                              variants={navVariants}
                              whileHover={{x:2}}
                              key={index}
                              onClick={() => handleSolutionClick(nav.id)}
                              className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              {nav.title}
                          </motion.div>
                      ))}
                  </motion.div>
              )}
              <Link onClick={() => setShowMobileMenu(false)} className="hover:text-black font-semibold text-primary transition-all duration-200 ease-out" href={'/casestudies'}>Case Studies</Link>
              <Link onClick={() => setShowMobileMenu(false)} className="hover:text-black font-semibold text-primary transition-all duration-200 ease-out" href={'/careers'}>Careers</Link>
              <Link onClick={() => setShowMobileMenu(false)} className="hover:text-black font-semibold text-primary transition-all duration-200 ease-out" href={'#'}>The Team</Link>
              <Link onClick={() => setShowMobileMenu(false)} className="hover:text-black font-semibold text-primary transition-all duration-200 ease-out" href={'https://infogainconsulting.com/'}>About Us</Link>
          </motion.div>
        </div>
      )}
    </>
  )
}
