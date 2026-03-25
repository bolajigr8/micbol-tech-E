'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { NAV_LINKS } from '@/types/constants'
import LoginModal from '../Auth/LoginModal'
import { ThemeToggle } from '@/hooks/theme-toggle'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [, setIsDesktop] = useState(false)
  const [showModal, setShowModal] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      <main className='z-99 fixed w-full top-0 py-4 lg:py-6'>
        <section className='container max-w-6xl mx-auto px-4 md:px-6'>
          <div className='border border-white/15 rounded-[27px] lg:rounded-full bg-neutral-950/70 backdrop-blur'>
            <section className='flex items-center justify-between px-4 py-2'>
              {/* Logo */}
              <div>
                <Link href='/'>
                  <svg
                    className='-ml-10 sm:ml-3'
                    width='180'
                    height='60'
                    viewBox='0 0 300 120'
                    xmlns='http://www.w3.org/2000/svg'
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
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className='hidden lg:flex flex-wrap gap-3 items-center'>
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-3 py-2 rounded-md text-sm ${
                      pathname === link.href
                        ? 'text-lime-400'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Desktop Log In button */}
              <div className='hidden lg:flex items-center gap-3'>
                <ThemeToggle />
                <button
                  onClick={() => setShowModal(true)}
                  className='rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-90'
                >
                  Log In
                </button>
              </div>

              {/* Mobile: Theme Toggle + Hamburger */}
              <div className='flex items-center gap-2 lg:hidden'>
                <ThemeToggle />
                <svg
                  xmlns='http://www.w3.org/2000/svg'
                  width='24'
                  height='24'
                  viewBox='0 0 24 24'
                  fill='none'
                  stroke='currentColor'
                  strokeWidth='2'
                  strokeLinecap='round'
                  strokeLinejoin='round'
                  className='lg:hidden cursor-pointer'
                  onClick={() => setIsOpen(!isOpen)}
                >
                  <line
                    className={`transition origin-left ${isOpen ? 'rotate-45 -translate-y-1' : ''}`}
                    x1='3'
                    y1='6'
                    x2='21'
                    y2='6'
                  />
                  <line
                    className={`transition ${isOpen ? 'opacity-0' : ''}`}
                    x1='3'
                    y1='12'
                    x2='21'
                    y2='12'
                  />
                  <line
                    className={`origin-left transition ${isOpen ? '-rotate-45 translate-y-1' : ''}`}
                    x1='3'
                    y1='18'
                    x2='21'
                    y2='18'
                  />
                </svg>
              </div>
            </section>

            {/* Mobile Menu — inside the bordered container, matching Navbar B */}
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  className='overflow-hidden'
                >
                  <div className='flex flex-col items-center py-4 gap-4'>
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`px-4 text-base py-1 rounded-md ${
                          pathname === link.href
                            ? 'text-lime-400'
                            : 'text-gray-300 hover:text-white'
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                    <button
                      onClick={() => {
                        setShowModal(true)
                        setIsOpen(false)
                      }}
                      className='rounded-full bg-lime-400 px-5 py-2 text-sm font-semibold text-neutral-950 transition-opacity hover:opacity-90'
                    >
                      Log In
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>
      </main>

      <div className='pb-21.5 md:pb-24.5 lg:pb-24.5' />

      {showModal && <LoginModal closeModal={() => setShowModal(false)} />}
    </>
  )
}
