import Link from "next/link";
import ChevronRight from "../assets/ChevronRight";


export default function SolutionsCard({
    id,
    icon,
    title,
    description
}) {
  return (
    <div className="p-6 lg:max-w-[300px] lg:min-h-[340px] flex flex-col justify-center border-2 border-primary bg-transparent hover:bg-primary rounded-2xl group/card">
        <div className="flex justify-center items-center w-14 h-14 m-auto">
          {icon}
        </div>
        <div className="text-center items-center ">
            <h3 className="p-1 text-primary group-hover/card:text-white font-semibold">{title}</h3>
            <p className="px-1 py-6 text-black group-hover/card:text-white">{description}</p>
            <div className="group/button">
                <Link className="m-auto flex flex-row justify-center py-2 px-5 bg-transparent group-hover/button:bg-white border-2 border-primary group-hover/card:border-white text-primary group-hover/button:text-primaryrgb group-hover/card:text-white group-hover/button:font-semibold rounded-md relative" 
                   href={`/solutions/${id}/${title.toLowerCase().replace(/\s/g, "-")}`}
                   passHref>
                        Learn more 
                        <ChevronRight className="absolute right-8 top-1/2 transform -translate-y-1/2 h-4 w-4 rotate-180 transition-transform duration-300 group-hover/button:right-2 stroke-primary group-hover/button:stroke-primaryrgb group-hover/card:stroke-white" />
                </Link>
            </div>
        </div>

    </div>
  )
}
