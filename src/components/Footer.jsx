import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='md:mx-10'>
      <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10  mt-40 text-sm'>

        <div>
          <img className='mb-5 w-40' src={assets.M} alt="" />
          <p className='w-full md:w-2/3 text-gray-600 leading-6'>BookMyDoc is your trusted partner in simplifying healthcare access. We connect patients with top doctors and healthcare providers for seamless appointment scheduling. Whether you're booking a consultation, managing follow-ups, or exploring expert care options, our platform ensures convenience at your fingertips.
          </p>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>COMPANY</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>

        <div>
          <p className='text-xl font-medium mb-5'>GET IN TOUCH</p>
          <ul className='flex flex-col gap-2 text-gray-600'>
            <li>+91 8569326556</li>
            <li>bookmydoc@gmail.com</li>
          </ul>
        </div>

      </div>

      <div>
        <hr />
        <p className='py-5 text-sm text-center'>Copyright 2025 @BookMyDoc.com - All Right Reserved.</p>
      </div>

    </div>
  )
}

export default Footer
