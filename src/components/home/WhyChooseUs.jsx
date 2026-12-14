
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  Dumbbell,
  Users,
  Target,
  HeartPulse,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react'

const features = [
  {
    icon: Dumbbell,
    number: '01',
    title: 'Modern Equipment',
    description: 'Train smarter with quality fitness equipment designed for effective workouts.',
    tag: 'TRAIN BETTER'
  },
  {
    icon: Users,
    number: '02',
    title: 'Expert Trainers',
    description: 'Get professional coaching, guidance and motivation from experienced trainers.',
    tag: 'TRAIN WITH EXPERTS'
  },
  {
    icon: Target,
    number: '03',
    title: 'Personalized Programs',
    description: 'Workout plans tailored to your fitness goals, body type and experience.',
    tag: 'YOUR GOALS'
  },
  {
    icon: HeartPulse,
    number: '04',
    title: 'Healthy Lifestyle',
    description: 'Build strength, improve endurance and develop healthy daily habits.',
    tag: 'LIVE HEALTHY'
  },
  {
    icon: ShieldCheck,
    number: '05',
    title: 'Safe Environment',
    description: 'Enjoy a clean, comfortable and supportive space for your fitness journey.',
    tag: 'TRAIN WITH CONFIDENCE'
  },
  {
    icon: TrendingUp,
    number: '06',
    title: 'Visible Progress',
    description: 'Stay consistent, track your improvements and work towards lasting results.',
    tag: 'KEEP PROGRESSING'
  }
]

const WhyChooseUs = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#05080d] text-white px-6 md:px-16 lg:px-20 py-24">

      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-sky-500/10 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] bg-blue-700/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="flex flex-col lg:flex-row justify-between gap-10 mb-16">

          <div>
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-[2px] bg-sky-500" />
              <span className="text-sky-400 text-xs tracking-[5px] uppercase">
                The Raja Difference
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-anton uppercase leading-[1.05]">
              WHY CHOOSE
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
                RAJA FITNESS.
              </span>
            </h1>
          </div>

          <div className="lg:w-[38%] flex flex-col justify-end">
            <p className="text-gray-400 text-sm md:text-base leading-8">
              We're more than just a gym. We're your fitness partner,
              committed to helping you achieve your goals through expert
              guidance, modern equipment, and a motivating training
              environment. Every step forward brings you closer to a
              stronger, healthier you.
            </p>

            <div className="flex items-center gap-3 mt-6">
              <span className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_12px_#38bdf8]" />
              <span className="text-xs text-sky-400 tracking-[3px] uppercase">
                Stronger Every Day
              </span>
            </div>
          </div>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

          {features.map((item, index) => {
            const Icon = item.icon

            return (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative min-h-[280px] overflow-hidden rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.07] to-white/[0.015] p-8 hover:border-sky-400/40 transition-all duration-500"
              >

                <span className="absolute -right-2 -top-9 text-[140px] font-anton text-white/[0.025] select-none group-hover:text-sky-400/[0.07] transition-colors duration-500">
                  {item.number}
                </span>

                <div className="relative z-10 flex justify-between items-start">

                  <div className="w-14 h-14 rounded-2xl border border-sky-400/20 bg-sky-400/10 flex items-center justify-center group-hover:bg-sky-400 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.3)] transition-all duration-500">
                    <Icon
                      size={26}
                      strokeWidth={1.6}
                      className="text-sky-400 group-hover:text-black transition-colors duration-300"
                    />
                  </div>

                  <ArrowUpRight
                    size={22}
                    className="text-white/30 group-hover:text-sky-400 group-hover:rotate-45 transition-all duration-300"
                  />

                </div>

                <div className="relative z-10 mt-9">

                  <span className="text-[10px] tracking-[3px] text-sky-400/70 uppercase">
                    {item.tag}
                  </span>

                  <h2 className="text-2xl font-anton uppercase mt-3 mb-3 group-hover:text-sky-400 transition-colors duration-300">
                    {item.title}
                  </h2>

                  <p className="text-sm text-gray-400 leading-7 max-w-sm">
                    {item.description}
                  </p>

                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-sky-400 to-blue-600 group-hover:w-full transition-all duration-700" />

                <div className="absolute -bottom-24 -right-16 w-40 h-40 rounded-full bg-sky-400/0 blur-[70px] group-hover:bg-sky-400/20 transition-all duration-700" />

              </motion.div>
            )
          })}

        </div>

        <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-5 border-t border-white/10 pt-8">
          <p className="text-xs text-gray-500 tracking-widest uppercase">
            Your Journey. Your Strength. Your Transformation.
          </p>

          <span className="text-xs text-sky-400 tracking-[3px] uppercase">
            RAJA FITNESS STUDIO UNISEX
          </span>
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs