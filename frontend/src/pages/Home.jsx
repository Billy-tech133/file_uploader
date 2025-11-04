import {useContext} from 'react'
import Register from '../components/Register';
import Login from '../components/Login';
import { AppContext } from '../contextApi.jsx';

const Home = () => {
  const { isUserRegistered, isUserLoggedIn, registerModal, loginModal } = useContext(AppContext);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-600 relative">
      {/* Background image overlay */}
      <div 
        className="absolute inset-0 bg-[url('/src/assets/headerImage.avif')] bg-cover bg-center opacity-60 mix-blend-overlay"
        aria-hidden="true"
      ></div>
      
      {/* Content */}
      <div className="relative z-10 h-full text-center p-8">
        <h1 className="text-4xl font-bold text-white">Welcome to File Uploader</h1>
        <div className="md:flex  h-[90%] mt-8 space-y-6 mx-auto gap-8 ">
        <article className="home_article">
            <h1 className="text-2xl font-semibold">Create An Account</h1>
            <p className="text-white">Create an account to securely upload and manage your files with ease. Our platform ensures your data is protected and accessible whenever you need it.</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">Sign Up</button>
        </article>
        <article className="home_article">
            <h1 className="text-2xl font-semibold">Create A folder</h1>
            <p className="text-white">Sign in to create and manage your folders, folders can contain files and help you organize your uploads.</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">Create folder</button>
        </article>
        <article className="home_article">
            <h1 className="text-2xl font-semibold">Upload Files</h1>
            <p className="text-white">Easily upload files to your account. Our intuitive interface allows you to drag and drop files or select them from your device for quick uploads.</p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg">Upload Files</button>
        </article>
        </div>
      </div>
      {registerModal && <Register />}
      {loginModal && <Login />}
    </main>
  )
}

export default Home
