import React from 'react'

const Sidebar = () => {
  return (
    <section className='hidden md:block absolute left-0 top-0 my-4 mx-6 bg-darkgray p-4 rounded-lg shadow-lg w-full max-w-xs text-white h-[96vh]'>
      <h2 className='text-xl font-bold mb-4'>Sidebar</h2>
      <ul>
        <li className='mb-2'><a href='#' className='hover:text-lightorange'>Link 1</a></li>
        <li className='mb-2'><a href='#' className='hover:text-lightorange'>Link 2</a></li>
        <li className='mb-2'><a href='#' className='hover:text-lightorange'>Link 3</a></li>
      </ul>
    </section>
  )
}

export default Sidebar
