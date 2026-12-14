
'use client'

import { img } from '@/app/assets/img'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
import {
  Award,
  Dumbbell,
  BadgeCheck,
  BicepsFlexed,
  Whistle,
  ShieldCheck,
  ArrowUpRight,
  Play
} from 'lucide-react'
import Link from 'next/link'

const Banner = () => {

  const stats = [
    {
      number: '500+',
      label: 'Active Members',
      icon: BicepsFlexed
    },
    {
      number: '5+',
      label: 'Certified Coaches',
      icon: Whistle
    },
    {
      number: '100%',
      label: 'Focus on Safety',
      icon: ShieldCheck
    }
  ]

  const benefits = [
    { icon: Award, text: 'Certified Elite Coaches' },
    { icon: Dumbbell, text: 'Modern Equipment' },
    { icon: BadgeCheck, text: 'Personalized Training' }
  ]

  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#05080d] text-white flex items-center">

      {/* BACKGROUND IMAGE */}

      <Image
        src={img.banner_2}
        alt="Raja Fitness Studio"
        fill
        priority
        sizes="100vw"
        className="object-cover object-center"
      />

      {/* OVERLAY */}

      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-black/40" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />

      <div className="absolute -top-40 right-0 w-[500px] h-[500px] bg-sky-500/15 blur-[150px] rounded-full" />

      {/* CONTENT */}

      <div className="relative z-10 max-w-[1500px] mx-auto w-full px-6 md:px-12 lg:px-20 pt-32 pb-20">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT CONTENT */}

          <div className="lg:col-span-8">

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-3 border border-sky-400/30 bg-sky-400/5 rounded-full px-5 py-3 mb-8"
            >
              <Dumbbell size={17} className="text-sky-400" />
              <span className="text-[10px] md:text-xs tracking-[3px] uppercase text-gray-200">
                The Ultimate Fitness Destination
              </span>
            </motion.div>

            <div className="overflow-hidden">

              <motion.h1
                initial={{ opacity: 0, y: 80 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="font-bebas text-[clamp(4rem,9vw,9rem)] uppercase leading-[0.85] tracking-wide"
              >
                BREAK YOUR
                <br />
                LIMITS.
                <span className="block font-londrina text-sky-400 mt-3">
                  BECOME <span className="font-bebas">UNSTOPPABLE.</span>
                </span>
              </motion.h1>

            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-gray-300 text-base md:text-xl mt-8 max-w-2xl leading-relaxed"
            >
              Push beyond limits. Build a stronger version of yourself.
              Your transformation starts here.
            </motion.p>

            {/* BENEFITS */}

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-x-7 gap-y-4 mt-8"
            >
              {benefits.map((item, index) => {
                const Icon = item.icon

                return (
                  <div key={index} className="flex items-center gap-2 text-xs md:text-sm text-gray-300">
                    <Icon size={17} className="text-sky-400" />
                    {item.text}
                  </div>
                )
              })}
            </motion.div>

            {/* BUTTONS */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-4 mt-10"
            >

              <Link
                href="/membership"
                className="group flex items-center gap-4 bg-sky-500 text-black px-8 py-4 font-bold uppercase tracking-wider text-sm hover:bg-white transition-all duration-300"
              >
                Join Now
                <ArrowUpRight size={19} className="group-hover:rotate-45 transition-transform" />
              </Link>

              <Link
                href="/about"
                className="group flex items-center gap-3 border border-white/30 px-8 py-4 text-sm uppercase tracking-wider hover:border-sky-400 hover:text-sky-400 transition-all duration-300"
              >
                <Play size={15} />
                Explore More
              </Link>

            </motion.div>

          </div>

          {/* RIGHT STATISTICS */}

          <div className="lg:col-span-4 flex flex-col gap-4 lg:pl-5">

            {stats.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.4 + index * 0.2
                  }}
                  className="group relative flex items-center justify-between border border-white/10 bg-black/60 backdrop-blur-md p-6 hover:border-sky-400/50 transition-all duration-500"
                >

                  <div>
                    <h2 className="text-4xl md:text-5xl font-bebas tracking-wider">
                      {item.number}
                    </h2>

                    <p className="text-xs text-gray-400 tracking-[2px] uppercase mt-2">
                      {item.label}
                    </p>
                  </div>

                  <div className="w-12 h-12 flex items-center justify-center bg-sky-500/10 border border-sky-400/20 group-hover:bg-sky-500 transition-colors duration-300">
                    <Icon size={23} className="text-sky-400 group-hover:text-black transition-colors" />
                  </div>

                  <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-sky-400 group-hover:w-full transition-all duration-500" />

                </motion.div>
              )
            })}

          </div>

        </div>

        {/* BOTTOM LABEL */}

        <div className="mt-20 pt-6 border-t border-white/15 flex justify-between items-center">
          <p className="text-[10px] tracking-[4px] uppercase text-gray-400">
            Raja Fitness Studio Unisex
          </p>

          <p className="text-[10px] tracking-[4px] uppercase text-sky-400">
            Train Hard. Stay Strong.
          </p>
        </div>

      </div>

    </section>
  )
}

export default Banner
