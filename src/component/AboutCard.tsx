import React from 'react'
import heropic from '../assets/logo/heroImg.jpeg'

const AboutCard = () => {
  return (
    <>
        <div
          className="relative isolate overflow-hidden rounded-2xl
            bg-bg-card border-2 border-border-default hover:border-border-hover p-3 shadow-[inset_0_0_35px_10px_rgba(139,92,246,0.22) hover:shadow-[0_0_20px_rgba(147,51,234,0.35)] "
        >
          <div className="flex justify-between">
            <h1
              className="
            text-text-primary 
            font-bold 
            text-card-title "
            >
              About Me
            </h1>
            <button>➡️</button>
          </div>

          <div className="grid grid-cols-[1fr_1fr] pt-2 gap-2">
            <div className="">
              <img
                src={heropic}
                alt="profile"
                className=" bg-white rounded-2xl h-[100%]  w-[100%]] "
              />
            </div>
            <div className="">
              <p className="text-accent font-bold">Developer.MERN Stack</p>
              <p className="text-text-secondary pt-2">
                I`m a passionate developer who loves building and learning new
                things.
              </p>
            </div>
          </div>
        </div>
    </>
  )
}

export default AboutCard