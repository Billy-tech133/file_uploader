import React from 'react'
import { useForm } from 'react-hook-form'
import { LuX } from 'react-icons/lu';
import { useContext } from 'react';
import { AppContext } from '../contextApi.jsx';

const Login = () => {
    const {register, handleSubmit, formState: {errors}} = useForm();
    const { setLoginModal } = useContext(AppContext);

    const onSubmit = data => {
        console.log(data);
    }
  return (
    <div className='absolute inset-0 flex items-center justify-center bg-gray-600/50 z-50 w-full h-full'>
      <section className='bg-darkgray p-8 rounded-lg shadow-lg w-full max-w-md text-white'>
        <div className='flex justify-between items-center'>
        <h2 className='text-2xl font-bold mb-4 text-white'>Login to Your Account</h2>
        <button className='text-2xl font-bold cursor-pointer hover:text-lightorange' onClick={() => setLoginModal(false)}>
            <LuX />
        </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className='text-white'>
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
          <button type='submit' className='w-full bg-orange text-white py-2 rounded-md hover:bg-blue-700'>Login</button>
        </form>
      </section>
    </div>
  )
}

export default Login
