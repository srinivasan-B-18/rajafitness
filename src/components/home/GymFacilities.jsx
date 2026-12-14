
'use client'

import React from 'react'
import Image from 'next/image'
import { img } from '@/app/assets/img'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const facilities = [
  {
    number: '01',
    title: 'Strength Training',
    subtitle: 'BUILD YOUR POWER',
    description: 'Develop strength and muscle with dedicated weight training equipment.',
    image: img.faceilities_1,
    size: 'md:col-span-2 md:row-span-2'
  },
  {
    number: '02',
    title: 'Cardio Zone',
    subtitle: 'PUSH YOUR LIMITS',
    description: 'Improve endurance and keep your body moving.',
    image: img.faceilities_2,
    size: ''
  },
  {
    number: '03',
    title: 'Personal Coaching',
    subtitle: 'TRAIN SMARTER',
    description: 'Get expert guidance and training support.',
    image: img.faceilities_3,
    size: ''
  },
  {
    number: '04',
    title: 'Group Training',
    subtitle: 'ENERGY TOGETHER',
    description: 'Stay motivated in an energetic training environment.',
    image: img.faceilities_4,
    size: ''
  },
  {
    number: '05',
    title: 'Modern Gym Space',
    subtitle: 'MADE FOR FITNESS',
    description: 'Enjoy a comfortable and motivating workout space.',
    image: img.faceilities_5,
    size: 'md:col-span-2'
  }
]

const GymFacilities = () => {
  return (
    <section className="bg-[#080b10] text-white px-6 md:px-16 lg:px-20 py-24">

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-14">

          <div>
            <p className="text-sky-500 text-xs tracking-[5px] uppercase mb-5">
              Explore Our Space
            </p>

            <h2 className="text-5xl md:text-7xl font-anton uppercase leading-none">
              BUILT TO
              <br />
              <span className="text-sky-500">PERFORM.</span>
            </h2>
          </div>

          <p className="text-gray-400 max-w-sm text-sm leading-7">
            Everything you need to train harder, move better and
            achieve more. Discover the facilities that make
            every workout count.
          </p>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[260px] md:auto-rows-[240px] gap-4">

          {facilities.map((item, index) => (

            <motion.div
              key={item.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1]
              }}
              className={`group relative overflow-hidden bg-[#15191e] ${item.size}`}
            >

              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />

              <div className="absolute top-5 left-6 flex items-center gap-3">
                <span className="text-sky-400 text-xs tracking-widest">
                  / {item.number}
                </span>
                <span className="w-8 h-px bg-white/40" />
                <span className="text-white/70 text-[10px] tracking-[2px]">
                  {item.subtitle}
                </span>
              </div>

              <div className="absolute bottom-0 left-0 w-full p-6 md:p-8">

                <div className="flex justify-between items-end gap-4">

                  <div>
                    <h3 className="text-2xl md:text-3xl font-anton uppercase">
                      {item.title}
                    </h3>

                    <p className="text-white/60 text-xs md:text-sm mt-2 max-w-sm">
                      {item.description}
                    </p>
                  </div>

                  <div className="shrink-0 w-10 h-10 border border-white/40 flex items-center justify-center group-hover:bg-sky-500 group-hover:border-sky-500 transition-colors duration-300">
                    <ArrowUpRight size={19} />
                  </div>

                </div>

                <div className="w-full h-px bg-white/30 mt-6 overflow-hidden">
                  <motion.div className="h-full bg-sky-500 w-0 group-hover:w-full transition-all duration-700" />
                </div>

              </div>

            </motion.div>

          ))}

        </div>

        <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/10">
          <span className="text-gray-500 text-[10px] tracking-[3px] uppercase">
            Raja Fitness Studio Unisex
          </span>

          <span className="text-sky-500 text-xs tracking-widest">
            TRAIN. GROW. REPEAT.
          </span>
        </div>

      </div>
    </section>
  )
}

export default GymFacilities
