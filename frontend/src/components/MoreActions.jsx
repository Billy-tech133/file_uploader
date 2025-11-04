import React from 'react'
import { LuDelete, LuMove, LuPencil, LuShare, LuX} from 'react-icons/lu'

const MoreActions = () => {
  return (
    <div className='absolute right-0 top-12 flex flex-col bg-lightgray-3 text-darkgray border rounded-md shadow-lg p-2 [&>button]:border-b-1 [&>button]:last:border-b-0 [&>button]:border-darkgray [&>button]:px-4 [&>button]:py-2 [&>button]:text-left [&>button]:w-full'>
        <button className='hover:bg-gray-100'>
            <LuX className='inline mb-1 mr-2' />
            Close
        </button>
        <button className='hover:bg-gray-100'>
            <LuPencil className='inline mb-1 mr-2' />
            Rename
        </button>
        <button className='hover:bg-gray-100'>
            <LuMove className='inline mb-1 mr-2' />
            Move
        </button>
        <button className='hover:bg-gray-100'>
            <LuShare className='inline mb-1 mr-2' />
            Share
        </button>
        <button className='hover:bg-gray-100'>
            <LuDelete className='inline mb-1 mr-2' />
            Delete
        </button>
    </div>
  )
}

export default MoreActions
