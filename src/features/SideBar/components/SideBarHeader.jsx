import React from 'react'
import { Link } from 'react-router'

function SideBarHeader() {
  return (
    <div className='border-b border-zinc-300 px-6 py-3 shadow-2xs'>
      <Link to="/" className='flex justify-between items-center'>
      <img src="./Logo.png" alt="Admin Logo" className='size-16' />
      <span className='font-bold text-[#6425ff] text-xl'>Shopino Admin</span>
      </Link>
    </div>
  )
}

export default SideBarHeader