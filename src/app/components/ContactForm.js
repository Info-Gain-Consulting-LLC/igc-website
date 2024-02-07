import ChevronRight from "../assets/ChevronRight";

export default function ContactForm() {
  return (
    <div className="flex flex-col">
        <form className="flex flex-col py-4 px-5 lg:px-32 font-medium text-primary" action="">
          <label className="text-black" htmlFor="">First Name</label>
          <input className="border rounded-lg border-primary p-2" type="text" />
          <label className="pt-2 text-black" htmlFor="">Last Name</label>
          <input className="border rounded-lg border-primary p-2" type="text" />
          <label className="pt-2 text-black" htmlFor="">Organization</label>
          <input className="border rounded-lg border-primary p-2" type="text" />
          <label className="pt-2 text-black" htmlFor="">Job Title</label>
          <input className="border rounded-lg border-primary p-2" type="text" />
          <label className="pt-2 text-black" htmlFor="">Email Address</label>
          <input className="border rounded-lg border-primary p-2" type="email" />
          <label className="pt-2 text-black" htmlFor="">Phone Number</label>
          <input className="border rounded-lg border-primary p-2" type="tel" />
          <label className="pt-2 text-black" htmlFor="">Message</label>
          <textarea className="border rounded-lg border-primary" name="" id="" cols="30" rows="5"></textarea>
          <div className="pt-7 group/button w-12">
                <button className="flex flex-row justify-center py-2 px-20 bg-primary hover:bg-white border-2 border-primary text-white group-hover/button:text-primary group-hover/button:font-semibold rounded-md relative">Send 
                <ChevronRight className="absolute right-6 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-4 stroke-white group-hover/button:stroke-primary" /></button>
            </div>
        </form>
      </div>
  )
}
