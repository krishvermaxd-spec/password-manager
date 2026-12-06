import React from 'react'

const Navbar = () => {
  return (
    <div>
      <nav>
        <div className='flex justify-between items-center gap-3 bg-purple-200/60 h-8'>
        <h1 className='mx-2 font-bold cursor-pointer'>Password manager</h1>
       <button className='border border-violet-300 text-violet-900 font-semibold rounded-xl mx-5 px-2' ><a href='https://github.com/krishvermaxd-spec' target='_blank'>Github</a></button>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
