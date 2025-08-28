"use client"

import React from 'react'
import { ArrowSquareLeft } from '@phosphor-icons/react'
import { useRouter } from 'next/navigation'

const Header = ({title}) => {
    const router = useRouter()

    const handleBack = (e)=>{
        e.preventDefault()
        router.back()
    }
  return (
    <div className=" flex justify-between items-center mb-4">
                <button className='text-black' onClick={handleBack}><ArrowSquareLeft size={32}/> Back</button>
                <h3 className='text-2xl text-black mb-4 font-bold'>{title}</h3>
            </div>
  )
}

export default Header