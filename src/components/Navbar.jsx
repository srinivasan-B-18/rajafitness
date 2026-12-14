
'use client'

import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const Navbar = () => {
  const [bg, setBg] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const bgControl = () => setBg(window.scrollY > 30)

    window.addEventListener('scroll', bgControl)
    bgControl()

    return () => window.removeEventListener('scroll', bgControl)
  }, [])

  const links = [
    { name: 'About', href: '/about' },
    { name: 'Membership', href: '/membership' },
    { name: 'Contact', href: '/contact' },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
      ${bg
        ? 'bg-[#080d14]/95 backdrop-blur-xl border-b border-white/10 shadow-xl'
        : 'bg-transparent border-b border-transparent'
      }`}>

      <div className="max-w-[1500px] mx-auto h-20 px-6 md:px-12 lg:px-20 flex items-center justify-between">

        {/* LOGO */}

        <Link href="/" onClick={closeMenu} className="relative z-50">
          <h1 className="text-xl md:text-2xl font-anton uppercase tracking-wider text-white">
            RA<span className="text-sky-400">J</span>A
            FITNESS <span className="text-sky-400">STUDIO</span>
          </h1>
          <p className="text-[8px] tracking-[4px] text-gray-400 mt-1">
            UNISEX FITNESS CENTER
          </p>
        </Link>

        {/* DESKTOP LINKS */}

        <div className="hidden lg:flex items-center gap-10">

          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative text-sm text-gray-300 hover:text-sky-400 transition-colors duration-300 py-2"
            >
              {link.name}

              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-sky-400 group-hover:w-full transition-all duration-300" />
            </Link>
          ))}

        </div>

        {/* DESKTOP BUTTON */}

        <Link
          href="/membership"
          className="hidden lg:flex items-center gap-3 bg-sky-500 text-black px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-white transition-colors duration-300"
        >
          Join Today
          <ArrowUpRight size={16} />
        </Link>

        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden relative z-50 text-white p-2"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>

      {/* MOBILE MENU */}

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:hidden overflow-hidden bg-[#080d14] border-t border-white/10"
          >

            <div className="px-7 py-8 flex flex-col">

              {links.map((link, index) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center justify-between py-5 border-b border-white/10 text-lg uppercase font-anton tracking-wider hover:text-sky-400 transition-colors"
                  >
                    {link.name}
                    <ArrowUpRight size={18} />
                  </Link>
                </motion.div>
              ))}

              <Link
                href="/membership"
                onClick={closeMenu}
                className="mt-7 flex items-center justify-center gap-3 bg-sky-500 text-black py-4 font-bold uppercase tracking-widest text-sm"
              >
                Join Today
                <ArrowUpRight size={18} />
              </Link>

              <p className="text-gray-600 text-[10px] tracking-[4px] uppercase text-center mt-8">
                RAJA FITNESS STUDIO UNISEX
              </p>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </nav>
  )
}

export default Navbar
