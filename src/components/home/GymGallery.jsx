
'use client'

import { img } from '@/app/assets/img'
import Image from 'next/image'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

    const gallery = [
    { image: img.gallery_1, title: 'Train Hard', category: 'STRENGTH TRAINING', span: 'md:col-span-2 md:row-span-2' },
    { image: img.gallery_2, title: 'Stay Focused', category: 'PERSONAL TRAINING', span: '' },
    { image: img.gallery_3, title: 'Push Limits', category: 'FITNESS CULTURE', span: '' },
    { image: img.gallery_4, title: 'Build Strength', category: 'GYM EQUIPMENT', span: '' },
    { image: img.gallery_5, title: 'Never Settle', category: 'WORKOUT SESSIONS', span: 'md:col-span-2' },
    ]

const GymGallery = () => {
  return (
    <section className="relative bg-[#05080d] text-white px-6 md:px-16 lg:px-20 py-24 overflow-hidden">

      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 blur-[150px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">

            <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 mb-14">

            <div>
                <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-[2px] bg-sky-500" />
                <span className="text-sky-400 text-xs tracking-[5px] uppercase">
                    Inside Raja Fitness
                </span>
                </div>

                <h2 className="text-5xl md:text-7xl font-anton uppercase leading-tight">
                OUR GYM <span className="text-sky-500">GALLERY.</span>
                </h2>
            </div>

            <p className="text-gray-400 text-sm leading-7 max-w-md">
                Take a look inside our fitness space, explore our equipment
                and experience the energy that drives every workout.
            </p>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[260px] md:auto-rows-[230px] gap-4">

            {gallery.map((item, index) => (
                <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 ${item.span}`}
                >

                <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                <div className="absolute inset-0 bg-sky-500/0 group-hover:bg-sky-500/10 transition-all duration-500" />

                <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-between items-end">

                    <div>
                    <span className="text-sky-400 text-[10px] tracking-[3px]">
                        {item.category}
                    </span>

                    <h3 className="text-2xl md:text-3xl font-anton uppercase mt-2">
                        {item.title}
                    </h3>
                    </div>

                    <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-sky-500 group-hover:border-sky-500 transition-all duration-300">
                    <ArrowUpRight size={20} />
                    </div>

                </div>

                <div className="absolute top-5 left-5 text-xs tracking-widest text-white/70">
                    0{index + 1} / 05
                </div>

                </motion.div>
            ))}

            </div>

        </div>
    </section>
  )
}

export default GymGallery
