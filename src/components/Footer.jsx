
import React from 'react'
import Link from 'next/link'
import {
  FaArrowRight,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaArrowUp
} from 'react-icons/fa6'

const Footer = () => {
  const links = [
    ['Home', '/'],
    ['About Us', '/about'],
    ['Programs', '/programs'],
    ['Trainers', '/trainers'],
    ['Gallery', '/gallery'],
    ['Contact', '/contact'],
  ]

  return (
    <footer
      id="top"
      className="relative overflow-hidden bg-[#080A0D] text-white"
    >

      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/footer-gym.jpg')" }}
      />

      {/* Dark overlays */}
      <div className="absolute inset-0 bg-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-blue-950/50" />

      {/* Blue lighting */}
      <div className="absolute -top-40 right-0 w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[150px]" />

      <div className="relative max-w-[1400px] mx-auto px-5 md:px-12 lg:px-16">

        {/* CTA */}
        <div className="py-16 md:py-20 border-b border-white/15">
          <p className="text-sky-400 text-xs uppercase tracking-[5px] mb-5">
            Don't wait for tomorrow
          </p>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">

            <h2 className="font-anton uppercase text-5xl md:text-7xl lg:text-8xl leading-[0.9]">
              BUILD YOUR
              <br />
              <span className="text-sky-400">BEST SELF.</span>
            </h2>

            <Link
              href="/contact"
              className="group w-fit flex items-center gap-8 bg-sky-400 text-black px-7 py-5 font-bold text-xs uppercase tracking-[2px] hover:bg-white transition-all"
            >
              Start Your Journey
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>

          </div>
        </div>

        {/* Footer content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 py-14">

          {/* Brand */}
          <div className="lg:col-span-5">

            <h3 className="font-anton uppercase text-3xl">
              RAJA <span className="text-sky-400">FITNESS</span>
            </h3>

            <p className="text-xs tracking-[5px] text-gray-400 mt-1">
              STUDIO
            </p>

            <p className="text-gray-400 text-sm leading-7 mt-6 max-w-sm">
              Stronger bodies. Stronger minds. Join our fitness community
              and take your training to the next level.
            </p>

            <div className="flex gap-3 mt-7">
              {[FaInstagram, FaFacebookF, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label={['Instagram', 'Facebook', 'YouTube'][i]}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center text-gray-300 hover:bg-sky-400 hover:text-black hover:border-sky-400 transition-all"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold uppercase tracking-[3px] mb-7">
              Explore
            </h4>

            <div className="grid grid-cols-2 gap-y-5">
              {links.map(([name, href]) => (
                <Link
                  key={name}
                  href={href}
                  className="text-sm text-gray-400 hover:text-sky-400 transition-colors"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          {/* Timing */}
          <div className="lg:col-span-4">
            <h4 className="text-sm font-bold uppercase tracking-[3px] mb-7">
              Opening Hours
            </h4>

            <div className="space-y-5 text-sm">
              <div className="flex justify-between border-b border-white/15 pb-4 gap-3">
                <span className="text-gray-400">Monday – Friday</span>
                <span className="font-semibold">7 AM – 10 PM</span>
              </div>

              <div className="flex justify-between border-b border-white/15 pb-4 gap-3">
                <span className="text-gray-400">Saturday – Sunday</span>
                <span className="font-semibold">9 AM – 10 PM</span>
              </div>
            </div>

            <p className="text-sky-400 text-xs uppercase tracking-[2px] mt-6">
              ● Train hard. Stay consistent.
            </p>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/15 py-6 flex flex-col md:flex-row justify-between items-center gap-5">

          <p className="text-gray-500 text-xs text-center">
          Raja Fitness Studio. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className="text-gray-400 text-xs hover:text-sky-400">
              Privacy Policy
            </Link>

            <Link href="/terms" className="text-gray-400 text-xs hover:text-sky-400">
              Terms & Conditions
            </Link>

            <a
              href="#top"
              aria-label="Back to top"
              className="w-10 h-10 bg-sky-400 text-black flex items-center justify-center hover:bg-white transition-all"
            >
              <FaArrowUp />
            </a>
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
