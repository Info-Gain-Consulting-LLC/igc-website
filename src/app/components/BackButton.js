import Link from "next/link";
import Back from "../assets/Back";

export default function BackButton() {
  return (
    <div className="flex justify-end p-10 z-10">
        <Link className="flex justify-between items-center p-3 lg:p-5 bg-transparent border-2 border-primary hover:bg-primary rounded-full cursor-pointer  ease-in duration-300 group" href='/'>
            <Back className='h-6 w-6 group-hover:mr-2 group-hover:stroke-white stroke-primary' />
            <p className="hidden group-hover:block text-white font-semibold">Back To Solutions</p>
        </Link>
    </div>
  )
}
