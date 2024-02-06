import Image from "next/image";
import Hero from "../../public/Images/hero.jpg"

export default function Home() {
  return (
    <main className="flex flex-col">
     <div className="overflow-hidden">
        <Image
          src={Hero}
          className="w-full"
          height={500}
          width={1440}
          alt="Hero Section Image"
          quality={100}
        />
    </div>
    <div className="py-20 px-80 flex flex-col justify-center text-center">
      <h2 className="text-primary text-5xl font-bold">Take a look at the solutions we offer</h2>
      <h4 className="px-2 pt-5 text-black font-semibold">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h4>
    </div>
    </main>
  );
}
