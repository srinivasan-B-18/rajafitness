
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  FaCheck,
  FaArrowRight,
  FaDumbbell,
  FaCrown,
  FaBolt,
  FaPlus
} from 'react-icons/fa6'

const Plans = () => {

  const plans = [
    {
      name: 'STARTER',
      title: 'BUILD YOUR FOUNDATION.',
      price: '999',
      duration: 'PER MONTH',
      icon: FaDumbbell,
      description: 'Start building a stronger body with the essentials you need.',
      features: [
        'Full Gym Access',
        'Basic Workout Guidance',
        'Locker Room Access',
        'Standard Equipment Access',
        'Flexible Workout Hours',
      ],
      tag: '01 / BEGINNER',
      popular: false,
    },
    {
      name: 'PRO',
      title: 'PUSH BEYOND LIMITS.',
      price: '1,499',
      duration: 'PER MONTH',
      icon: FaCrown,
      description: 'Take your training further with expert guidance and personalized support.',
      features: [
        'Unlimited Gym Access',
        'Personal Trainer Guidance',
        'Customized Workout Plan',
        'Body Composition Assessment',
        'Nutrition Guidance',
        'Progress Tracking',
      ],
      tag: '02 / ADVANCED',
      popular: true,
    },
    {
      name: 'ELITE',
      title: 'BUILT FOR GREATNESS.',
      price: '2,499',
      duration: 'PER MONTH',
      icon: FaBolt,
      description: 'An elevated fitness experience for members committed to serious results.',
      features: [
        'Everything In PRO',
        'Dedicated Personal Trainer',
        'Personalized Nutrition Plan',
        'Monthly Progress Tracking',
        'Advanced Fitness Assessment',
        'Priority Training Sessions',
      ],
      tag: '03 / PROFESSIONAL',
      popular: false,
    },
  ]

  return (
    <section className="relative bg-[#080808] text-white py-28 px-6 md:px-12 lg:px-20 overflow-hidden">

      <motion.div
        animate={{ x: [0, 60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-sky-500/10 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end mb-20">

          <div>

            <motion.p
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-sky-400 tracking-[5px] text-xs uppercase font-bold mb-7"
            >
              Membership / 2026
            </motion.p>

            <div className="overflow-hidden">

              <motion.h1
                initial={{ y: '100%' }}
                whileInView={{ y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="text-6xl md:text-8xl font-anton uppercase leading-[0.95]"
              >
                INVEST IN
                <br />
                YOUR <span className="text-sky-500">POWER.</span>
              </motion.h1>

            </div>

          </div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:pl-16"
          >
            <p className="text-gray-400 text-sm md:text-base leading-8 max-w-lg">
              Great results start with the right commitment. Choose your
              training experience, challenge your limits and discover
              what your body is capable of achieving.
            </p>

            <div className="flex items-center gap-4 mt-8">
              <span className="w-12 h-[2px] bg-sky-500" />
              <span className="text-xs tracking-[3px] text-gray-300 uppercase">
                Find Your Membership
              </span>
            </div>
          </motion.div>

        </div>

        <div className="flex flex-col border-t border-white/15">

          {plans.map((plan, index) => {
            const Icon = plan.icon

            return (

              <motion.div
                key={plan.name}
                initial={{ opacity: 0, x: index % 2 === 0 ? -70 : 70 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.12,
                  ease: [0.22, 1, 0.36, 1]
                }}
                className={`group relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-10 md:py-14 px-5 md:px-9 border-b border-white/15 transition-all duration-500 ${
                  plan.popular
                    ? 'bg-sky-500/[0.07]'
                    : 'hover:bg-white/[0.025]'
                }`}
              >

                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-sky-500 text-black px-5 py-2 text-[9px] font-bold tracking-[3px]">
                    MOST POPULAR
                  </div>
                )}

                <div className="lg:col-span-1 flex lg:flex-col items-center lg:items-start justify-between">

                  <span className="text-gray-600 text-4xl font-anton">
                    0{index + 1}
                  </span>

                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.15 }}
                    transition={{ duration: 0.7 }}
                    className="text-sky-400 text-2xl"
                  >
                    <Icon />
                  </motion.div>

                </div>

                <div className="lg:col-span-4">

                  <p className="text-sky-400 text-[10px] tracking-[3px] mb-3">
                    {plan.tag}
                  </p>

                  <h2 className="text-5xl md:text-6xl font-anton tracking-wide group-hover:text-sky-400 transition-colors duration-500">
                    {plan.name}
                  </h2>

                  <p className="text-white text-xs tracking-[2px] mt-3 font-semibold">
                    {plan.title}
                  </p>

                  <p className="text-gray-500 text-sm leading-7 mt-4 max-w-sm">
                    {plan.description}
                  </p>

                </div>

                <div className="lg:col-span-4">

                  <p className="text-gray-500 text-[10px] uppercase tracking-[3px] mb-6">
                    Membership Includes
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">

                    {plan.features.map((feature, i) => (

                      <motion.div
                        key={feature}
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + i * 0.07 }}
                        className="flex items-center gap-3"
                      >
                        <FaCheck className="text-sky-400 text-[10px] shrink-0" />

                        <span className="text-gray-300 text-xs">
                          {feature}
                        </span>

                      </motion.div>

                    ))}

                  </div>

                </div>

                <div className="lg:col-span-3 lg:text-right">

                  <div className="flex items-baseline lg:justify-end gap-1">

                    <span className="text-sky-400 text-xl">₹</span>

                    <motion.span
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.7, delay: 0.3 }}
                      className="text-5xl md:text-6xl font-anton"
                    >
                      {plan.price}
                    </motion.span>

                  </div>

                  <p className="text-gray-500 text-[10px] tracking-[3px] mt-2">
                    {plan.duration}
                  </p>

                  <motion.a
                    href="/contact"
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.96 }}
                    className={`mt-7 flex lg:ml-auto items-center justify-center gap-5 px-7 py-4 text-[10px] font-bold tracking-[3px] uppercase transition-all duration-300 ${
                      plan.popular
                        ? 'bg-sky-500 text-black hover:bg-white'
                        : 'border border-white/20 text-white hover:border-sky-500 hover:bg-sky-500 hover:text-black'
                    }`}
                  >
                    JOIN NOW
                    <FaArrowRight />
                  </motion.a>

                </div>

                <div className="absolute bottom-0 left-0 h-[2px] bg-sky-500 w-0 group-hover:w-full transition-all duration-700" />

              </motion.div>

            )
          })}

        </div>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-6 mt-12"
        >

          <p className="text-gray-500 text-xs tracking-widest uppercase">
            No shortcuts. Just commitment and consistency.
          </p>

          <a
            href="/contact"
            className="flex items-center gap-3 text-sky-400 text-xs uppercase tracking-widest hover:text-white transition-colors"
          >
            Need Membership Assistance?
            <FaArrowRight />
          </a>

        </motion.div>

      </div>

    </section>
  )
}

export default Plans
