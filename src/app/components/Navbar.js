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
import ContactUs from "./ContactUs"
import MessageNotification from "./MessageNotification"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

const handleFormSubmit = () => {
// Show the notification after form submission
setShowContact(false);
setShowNotification(true);
};

const handleCloseClick = () => {
setShowNotification(false);
}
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
      <nav data-site-header className="hidden lg:flex justify-between items-center px-10 xl:px-40 py-6 sticky top-0 z-50 bg-white shadow-md">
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
                        className="absolute z-50 mt-2 w-[200px] bg-white rounded-lg shadow-md border border-gray-300">
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('casemanagementsolution')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                Case Management
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('bidandcontractsolution')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                Bid and Contract
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('subdelegationandgrantssolution')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                Sub-Delegation and Grants
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('servicerequestsolution')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                Service Request
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('lawpro360')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                LawPro360
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('cargoforward360')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                CargoForward360
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('ictinfrastructure')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                ICT Infrastructure
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('businessprocessimprovement')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                Business Process Improvement
                            </motion.div>
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                onClick={() => handleSolutionClick('dataanalyticsandvisualization')}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
                            >
                                Data Analytics & Visualization
                            </motion.div>
                        {navs.map((nav, index) => (
                            <motion.div
                                variants={navVariants}
                                whileHover={{x:2}}
                                key={index}
                                onClick={() => handleSolutionClick(nav.id)}
                                className="py-2 px-4 text-primary hover:bg-primaryopacity2  cursor-pointer"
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
              <Link className="text-primary hover:text-black" href={'/insights'}>Insights</Link>
              {/*<Link className="text-primary hover:text-black" href={'#'}>The Team</Link>*/}
              <Link className="text-primary hover:text-black" href={'https://infogainconsulting.com/'}>About Us</Link>
              <div id="ContactUsNav" className="relative flex flex-col group">
                <div className="cursor-pointer text-primary hover:text-black" onClick={()=>setShowContact(true)}>Contact Us</div>
                <div className="absolute right-0 z-50 mt-5 p-5 w-[600px] hidden hover:flex group-hover:flex flex-col text-primary bg-white border border-gray-300 shadow-xl rounded-lg overflow-auto max-h-[75vh]">
                    <div className="grid grid-cols-2  ">
                        <div className="flex flex-col">
                            <h3 className="uppercase font-bold">Kenya</h3>
                            <div className="flex flex-col p-2 hover:bg-primaryopacity2">
                                <h4 className="text-black font-semibold">Address:</h4>
                                <Link className="hover:text-black hover:font-medium" href="https://maps.app.goo.gl/iGArzT6vWRK86J9HA">
                                    Parkside Villas<br/>Muthaiga North Road<br/>Nairobi, Kenya
                                </Link>
                            </div>
                            <div className="flex flex-col p-2 hover:bg-primaryopacity2">
                                <h4 className="text-black font-semibold">Contact:</h4>
                                <Link className="hover:text-black hover:font-medium" href={'https://www.linkedin.com/in/skioko/'}>Shadrack Kioko</Link>
                                <Link className="hover:text-black hover:font-medium" href="tel:+254727140583">+254-727-140-583</Link>
                            </div>
                        </div>
                        <div>
                            <h3 className="uppercase font-bold">USA</h3>
                            <div className="flex flex-col p-2 hover:bg-primaryopacity2">
                                <h4 className="text-black font-semibold">Address:</h4>
                                <Link className="pt-2 hover:text-black hover:font-medium" href="https://www.google.com/maps/place/1751+Pinnacle+Dr+6th+floor,+Tysons,+VA+22102,+USA/@38.9210906,-77.2285495,17z/data=!3m1!4b1!4m6!3m5!1s0x89b64aee2393f941:0x4d7545b2bed6785a!8m2!3d38.9210906!4d-77.2285495!16s%2Fg%2F11mbng9xds?entry=ttu&g_ep=EgoyMDI0MTAwOS4wIKXMDSoASAFQAw%3D%3D" target="_blank" rel="noopener">
                                    1751 Pinnacle Dr 6th Floor<br/>Mclean, VA 22102-4903. USA
                                </Link>
                            </div>
                            <div className="flex flex-col p-2 hover:bg-primaryopacity2">
                                <h4 className="text-black font-semibold">Contact:</h4>
                                <Link className="hover:text-black hover:font-medium" href={'https://www.linkedin.com/in/georgeigc/'}>George Mwangi</Link>
                                <Link className="hover:text-black hover:font-medium" href="tel:+1-703-755-0821" >+1-703-755-0821</Link>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col p-2 hover:bg-primaryopacity2">
                        <h4 className="text-black font-semibold">Email:</h4>
                        <Link href="mailto:enquiries@infogainconsulting.com" className="hover:text-black hover:font-medium">
                            enquiries@infogainconsulting.com
                        </Link>
                    </div>
                </div>
            </div>
          </div>
      </nav>

      {/* Mobile Menu */}
      <div data-site-header className="block sticky lg:hidden z-50 top-0 right-0 left-0 bg-white py-3 border-b border-neutral-400 w-full">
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
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('casemanagementsolution')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              Case Management
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('bidandcontractsolution')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              Bid and Contract
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('subdelegationandgrantssolution')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              Sub-Delegation and Grants
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('servicerequestsolution')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              Service Request
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('lawpro360')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              LawPro360
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('cargoforward360')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              CargoForward360
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('ictinfrastructure')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              ICT Infrastructure
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('businessprocessimprovement')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              Business Process Improvement
                          </motion.div>
                        <motion.div
                            variants={navVariants}
                            whileHover={{x:2}}
                            onClick={() => handleSolutionClick('dataanalyticsandvisualization')}
                            className="py-2 px-4 text-primary hover:text-black cursor-pointer"
                          >
                              Data Analytics & Visualization
                          </motion.div>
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
              <Link onClick={() => setShowMobileMenu(false)} className="hover:text-black font-semibold text-primary transition-all duration-200 ease-out" href={'/insights'}>Insights</Link>
              {/*<Link onClick={() => setShowMobileMenu(false)} className="hover:text-black font-semibold text-primary transition-all duration-200 ease-out" href={'#'}>The Team</Link>*/}
              <div className="cursor-pointer text-primary hover:text-black font-semibold" onClick={()=>setShowContact(true)}>Contact Us</div>
              <Link onClick={() => setShowMobileMenu(false)} className="hover:text-black font-semibold text-primary transition-all duration-200 ease-out" href={'https://infogainconsulting.com/'}>About Us</Link>
          </motion.div>
        </div>
      )}
      {showContact && <ContactUs setShowContact={setShowContact} handleFormSubmit={handleFormSubmit}/>}
      {showNotification && <MessageNotification handleCloseClick={handleCloseClick} />}
    </>
  )
}
