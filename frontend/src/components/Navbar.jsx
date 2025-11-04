import React, {useState, useContext} from 'react'
import { LuCircleUser, LuFolders, LuLogIn, LuLogOut } from 'react-icons/lu';
import { AppContext } from '../contextApi.jsx';

const Navbar = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { registerModal, setRegisterModal } = useContext(AppContext);

  return (
    <div className=''>
      <nav className='flex justify-between items-center p-4 bg-darkgray text-white font-bold px-8 '>
        <button
         className='flex items-center gap-2 px-4 py-2 rounded-md hover:bg-lightorange transition'
         
        >
          <LuFolders />
          file uploader
        </button>
        <div className='flex gap-6 [&>li>a]:hover:text-orange transition'>
          {!isLoggedIn ? (
            <button onClick={() => setRegisterModal(true)} className='flex items-center gap-1'>
              <LuLogIn />
              Login/Register
            </button>
          ) : (
            <li>
              <a href="" className='flex items-center gap-1'>
                <LuLogOut />
                Logout</a>
            </li>
          )}
            <li>
                <a href="" className='flex items-center gap-1'>
                <LuCircleUser />
                Profile
                </a>
            </li>
        </div>
      </nav>
    </div>
  )
}

export default Navbar
