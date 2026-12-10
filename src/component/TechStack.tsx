import React from 'react'
import logo from '../assets/logo/meologo.png'
import '../index.css';
const TechStack = () => {

    const TechList =[
        {image:`${logo}`, about:'react'},
        {image:`${logo}`, about:'javascript'},
        {image:`${logo}`, about:'typescript'},
        {image:`${logo}`, about:'typescript'},
        {image:`${logo}`, about:'typescript'},
    ];
  return (
    <>
    <div className="flex flex-col flex-wrap relative isolate overflow-hidden
        rounded-2xl color-bg-card bg-bg-card border-2 border-border-default hover:border-border-hover
         p-3
          hover:shadow-[0_0_20px_rgba(147,51,234,0.35)] mt-3">

          <h1 className="font-bold text-card-title text-text-primary">Tech Stack</h1>

          <div className='flex overflow-hidden justify-between p-2'>
            {TechList.map((link)=>(
                <img src={link.image} alt={link.about} className='h-11 w-11 hover:bg-purple-950 rounded-2xl hover:border-b hover:border-purple-100' />
            )
            )}
            
          </div>
      </div>
    </>
  )
}

export default TechStack;