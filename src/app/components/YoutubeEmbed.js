import React from 'react'

export default function YoutubeEmbed({embedId}) {
  return (
    <div className='flex justify-center w-full'>
        <iframe
            className=' rounded-2xl'
            width="560" 
            height="315" 
            src={`https://www.youtube.com/embed/${embedId}`} 
            title="IGC Company Profile" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerpolicy="strict-origin-when-cross-origin" 
            allowfullscreen></iframe>
    </div>
  )
}
