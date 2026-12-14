
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, Navigation, Clock, ArrowUpRight } from 'lucide-react'

const Location = () => {
  const mapUrl = 'https://www.google.com/maps?q=Raja+Fitness+Studio+Meenambakkam+Chennai&output=embed'

  return (
    <section className="bg-[#05080F] px-5 py-14 text-white md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">

        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-[10px] font-bold tracking-[3px] text-blue-400">
              FIND OUR STUDIO
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight sm:text-4xl">
              VISIT <span className="text-blue-500">US.</span>
            </h2>
          </div>

          <p className="hidden max-w-xs text-right text-xs leading-5 text-gray-500 sm:block">
            Your fitness journey starts with one visit.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid overflow-hidden rounded-xl border border-white/10 bg-[#0A101B] md:grid-cols-[1.15fr_1fr]"
        >
          <div className="relative h-[210px] sm:h-[250px]">
            <iframe
              src={mapUrl}
              title="Raja Fitness Studio location"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          <div className="flex flex-col justify-center p-5 sm:p-7">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                <MapPin size={19} />
              </div>
              <div>
                <p className="text-[10px] font-semibold tracking-[2px] text-blue-400">
                  OUR ADDRESS
                </p>
                <h3 className="mt-1 text-base font-bold">
                  Raja Fitness Studio Unisex
                </h3>
              </div>
            </div>

            <p className="text-sm leading-6 text-gray-400">
              Meenambakkam, Chennai, Tamil Nadu.
            </p>

            <div className="my-5 h-px bg-white/10" />

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Clock size={15} className="text-blue-400" />
              <span>Come visit us and explore our gym.</span>
            </div>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Raja+Fitness+Studio+Meenambakkam+Chennai"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 flex w-fit items-center gap-3 rounded-md bg-blue-600 px-5 py-3 text-[11px] font-bold tracking-wider transition hover:bg-blue-500"
            >
              GET DIRECTIONS
              <ArrowUpRight size={15} />
            </a>
          </div>
        </motion.div>

        <div className="mt-4 flex items-center justify-between text-[9px] font-semibold tracking-[2px] text-gray-600">
          <span>MEENAMBAKKAM, CHENNAI</span>
          <span className="text-blue-400">STRONGER EVERY DAY.</span>
        </div>

      </div>
    </section>
  )
}

export default Location
