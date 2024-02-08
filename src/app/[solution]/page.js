import Image from "next/image";
import SolutionHero from "../../../public/Images/solutions.jpg"
import SolutionSVG from "../../../public/Images/solution.svg"
import SectionHeader from "../components/SectionHeader";
import { useState } from "react";

const [solutionTitle, setSolutionTitle]=useState("");
const [solutionContent, setSolutionContent]=useState("");

export default function page() {
  return (
    <main className="flex flex-col">
        <div className="relative overflow-hidden">
            <Image
            src={SolutionHero}
            className="w-full"
            height={500}
            width={1440}
            alt="Hero Section Image"
            quality={100}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-primaryopacity to-transparent"></div>
            <div className="absolute top-5 right-0 transform -translate-y-1/2 text-white z-10 p-4">
                <h3 className="uppercase font-extrabold">Our Solutions</h3>
            </div>
      </div>
      <div className="flex flex-col pb-10">
        <SectionHeader text={solutionTitle} />
        <div className="flex flex-row">
            <div>
                <h4 className="text-black font-bold">What we Offer:</h4>
                <p className="text-primary font-medium">{solutionContent}</p>
            </div>
            <div>
            <Image
                src={SolutionHero}
                className="w-full"
                height={360}
                width={460}
                alt="Soluution Page Svg"
                quality={100}
            />
            <div className="pt-7 group/button w-12">
                <button className="flex flex-row justify-center py-2 px-20 bg-transparent hover:bg-primary border-2 border-primary text-primary group-hover/button:text-white group-hover/button:font-semibold rounded-md relative">Send 
                <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-primary group-hover/button:stroke-white" /></button>
            </div>
            </div>
        </div>
      </div>
    </main>
  )
}
