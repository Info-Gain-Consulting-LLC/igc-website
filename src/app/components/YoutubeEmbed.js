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
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen></iframe>
    </div>
  )
}
