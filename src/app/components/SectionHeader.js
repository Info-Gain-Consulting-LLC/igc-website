import React from 'react'

export default function SectionHeader({text}) {
  return (
    <div className="z-10">
    <h3 className="p-5 uppercase font-bold text-2xl lg:text-4xl text-primary relative flex items-center z-10">
      <span className="pr-2 absolute h-1 lg:h-[5px] bg-black left-0" style={{ width: "80px" }}></span>
      <span className="pl-20">{text}</span>
    </h3>
    </div>
  )
}
