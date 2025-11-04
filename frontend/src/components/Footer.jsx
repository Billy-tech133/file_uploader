import React from 'react'

const Footer = () => {
  return (
    <div className='bg-darkgray text-white py-6'>
      <div className='container mx-auto text-center'>
        <p>&copy; {new Date().getFullYear()} File Uploader. All rights reserved.</p>
      </div>
    </div>
  )
}

export default Footer
