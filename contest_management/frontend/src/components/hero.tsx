import {useState} from "react"
import { ReactTyped } from "react-typed"

export const Hero = () => {

    return (
    <div className="p-8 text-stone-800">
      <div className='max-w-[800px] mt-[-96px] w-full h-screen mx-auto text-center flex flex-col justify-center'>
        <p className='text-blue-500/70 font-bold text-4xl p-2'>MANAGING YOUR PLANNING NEEDS</p>
        <h1 className="text-olive-400 md: text-7xl sm:text-6xl text-4xl font bold md:py-6">Register members, create contest, enter events</h1>
        <div className='flex text-olive-800/70 md: text-5xl sm: text-4xl text-2xl justify-center items-center'>
          <p className='font-bold'>Flexible</p>
          <ReactTyped 
            className='font-bold pl-2'
            strings={['result calculation', 'result routing', 'result reporting']}
            typeSpeed={40}
            backSpeed={30}
            loop
            />
        </div>
      </div>
    </div>
    )
}