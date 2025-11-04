import React from 'react'
import {set, useForm} from 'react-hook-form';
import { useContext } from 'react';
import { AppContext } from '../contextApi.jsx';
import { LuX } from 'react-icons/lu';

const Register = () => {
    const {register, handleSubmit, formState: {errors}} = useForm();
    const { setIsUserRegistered, registerModal, setRegisterModal, loginModal, setLoginModal } = useContext(AppContext);

    const onSubmit = data => {
        console.log(data);
        setIsUserRegistered(true);
    }

  return (
    <div className='absolute inset-0 flex items-center justify-center bg-gray-600/50 z-50 w-full h-full'>
      <section className='bg-darkgray p-8 rounded-lg shadow-lg w-full max-w-md text-white'>
        <div className='flex justify-between items-center'>
        <h2 className='text-2xl font-bold mb-4 text-white'>Create an Account</h2>
        <button 
        className='text-2xl font-bold cursor-pointer hover:text-lightorange' 
        onClick={() => setRegisterModal(false)}>
        <LuX  />
        </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className='text-white'>
         <div className='mb-4'>
            <label htmlFor='name' className='block text-sm font-medium text-gray-700'>Name</label>
            <input type='text' id='name' className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' required {...register('name', { required: true })} />
            {errors.name && <span className='text-red-500'>Name is required</span>}
          </div>
          <div className='mb-4'>
            <label htmlFor='email' className='block text-sm font-medium text-gray-700'>Email</label>
            <input type='email' id='email' className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' required {...register('email', { required: true })} />
            {errors.email && <span className='text-red-500'>Email is required</span>}
          </div>
          <div className='mb-4'>
            <label htmlFor='password' className='block text-sm font-medium text-gray-700'>Password</label>
            <input type='password' id='password' className='mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2' required {...register('password', { required: true })} />
            {errors.password && <span className='text-red-500'>Password is required</span>}
          </div>
          <button type='submit' className='w-full bg-orange text-white py-2 rounded-md hover:bg-blue-700'>Register</button>
        </form>
        <p className='mt-4'>Already have an account? <button onClick={() => { setLoginModal(true); setRegisterModal(false); }} className='text-orange cursor-pointer hover:text-lightorange'>Login</button></p>
      </section>
    </div>
  )
}

export default Register
