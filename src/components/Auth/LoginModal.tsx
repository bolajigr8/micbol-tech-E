//  navabr A

'use client'

import { motion } from 'framer-motion'
import { FcGoogle } from 'react-icons/fc'
import { FaGithub } from 'react-icons/fa'
import Link from 'next/link'

const LoginModal = ({ closeModal }: { closeModal: () => void }) => {
  return (
    <div className='fixed inset-0 z-999 flex items-center justify-center bg-black/60 backdrop-blur-md'>
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.3 }}
        className='relative w-full max-w-md rounded-[27px] border border-white/15 bg-neutral-950/90 backdrop-blur px-10 py-10 flex flex-col items-center text-center shadow-2xl'
      >
        {/* Close button */}
        <button
          onClick={closeModal}
          className='absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full text-neutral-400 hover:text-white hover:bg-white/10 transition'
          aria-label='Close modal'
        >
          <svg
            xmlns='http://www.w3.org/2000/svg'
            width='18'
            height='18'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
            strokeLinecap='round'
            strokeLinejoin='round'
          >
            <line x1='18' y1='6' x2='6' y2='18' />
            <line x1='6' y1='6' x2='18' y2='18' />
          </svg>
        </button>

        {/* Logo */}
        <svg
          width='180'
          height='50'
          viewBox='0 0 300 120'
          xmlns='http://www.w3.org/2000/svg'
          className='mb-2'
        >
          <text
            x='50%'
            y='60%'
            fontFamily='Arial, sans-serif'
            fontSize='33'
            fontWeight='bold'
            fill='#a3e635'
            textAnchor='middle'
          >
            Micbol Tech
          </text>
        </svg>

        <h2 className='text-white text-2xl font-bold mb-1'>Welcome back</h2>
        <p className='text-neutral-400 text-sm mb-6'>Sign in to continue</p>

        {/* Google — non-functional for now */}
        <button
          disabled
          className='w-full flex items-center justify-center gap-3 bg-white text-neutral-900 font-medium py-3 rounded-full mb-3 shadow opacity-70 cursor-not-allowed'
        >
          <FcGoogle size={20} />
          Continue with Google
        </button>

        {/* GitHub — non-functional for now */}
        <button
          disabled
          className='w-full flex items-center justify-center gap-3 bg-neutral-800 border border-white/10 text-white font-medium py-3 rounded-full shadow opacity-70 cursor-not-allowed'
        >
          <FaGithub size={20} />
          Continue with GitHub
        </button>

        <p className='text-neutral-500 text-sm mt-6'>
          New here?{' '}
          <Link
            href='/register'
            className='text-lime-400 font-medium hover:underline'
            onClick={closeModal}
          >
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  )
}

export default LoginModal
