'use client'

import React from 'react'
import { useParams } from 'next/navigation'
import parisImage from "@/assets/paris.jpg"
import tokyoImage from "@/assets/japan.jpg"
import nyImage from "@/assets/newyork.jpg"
function page({params}) {
    const {city}=useParams()
  return (
    <div className='text-white mt-[100px] w-[50%]'>
        {city} is the beautiful city
        {
          city=="Paris" && <Image src={parisImg} width={400} height={400} alt='paris img'/>
        }
        {
          city=="Tokyo" && <Image src={tokyoImg} width={400} height={400} alt='tokyo img'/>
        }
        {
          city=="NewYork" && <Image src={newyorkImg} width={400} height={400} alt='newyork img'/>
        }
      
    </div>
  )
}

export default page
