
'use client'

import { img } from '@/app/assets/img'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { FaInstagram, FaArrowUpRightFromSquare } from 'react-icons/fa6'

const Trainers = () => {

  const trainers = [
    {
      image: img.trainer1,
      name: 'virat kohli',
      role: 'STRENGTH & CONDITIONING',
      experience: '08+',
      qualification: 'Certified Strength Coach',
      specialty: 'Strength Training',
      description: 'Building strength, improving performance and developing disciplined training routines.',
      number: '01',
    },
    {
      image: img.trainer2,
      name: 'RAHUL',
      role: 'BODYBUILDING SPECIALIST',
      experience: '06+',
      qualification: 'Advanced Fitness Trainer',
      specialty: 'Muscle Development',
      description: 'Focused on muscle growth, progressive overload and transforming physical potential.',
      number: '02',
    },
    {
      image: img.trainer3,
      name: 'Raja',
      role: 'FITNESS & NUTRITION',
      experience: '05+',
      qualification: 'Certified Fitness Coach',
      specialty: 'Fitness & Conditioning',
      description: 'Helping members achieve sustainable fitness through smart training and nutrition.',
      number: '03',
    },
  ]

  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.18,
      },
    },
  }

  const cardAnimation = {
    hidden: {
      opacity: 0,
      y: 80,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  }

  return (
    <section className="relative w-full overflow-hidden bg-[#050505] text-white px-6 md:px-12 lg:px-20 py-24 md:py-32">

      <div className="absolute top-20 -left-40 w-96 h-96 bg-sky-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="absolute bottom-20 -right-40 w-96 h-96 bg-blue-700/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center text-center mb-16 md:mb-24"
        >

          <div className="flex items-center gap-3 mb-6">
            <span className="w-10 h-[2px] bg-sky-500" />
            <span className="text-sky-400 text-xs md:text-sm tracking-[5px] uppercase font-semibold">
              Meet The Experts
            </span>
            <span className="w-10 h-[2px] bg-sky-500" />
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-anton uppercase leading-[0.95] tracking-wide">
            Built By <span className="text-sky-500">Experts.</span>
            <br />
            Driven By <span className="text-transparent [-webkit-text-stroke:1px_white]">Passion.</span>
          </h1>

          <p className="text-gray-400 text-sm md:text-base max-w-2xl leading-8 mt-8">
            Meet the dedicated professionals behind your transformation.
            Our experienced coaches bring knowledge, discipline and passion
            to every workout, helping you become stronger every day.
          </p>

        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >

          {trainers.map((trainer) => (

            <motion.div
              variants={cardAnimation}
              key={trainer.number}
              whileHover={{ y: -10 }}
              className="group relative bg-[#101010] border border-white/10 hover:border-sky-500/50 transition-colors duration-500"
            >

              <div className="relative h-[430px] sm:h-[480px] overflow-hidden">

                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover object-top grayscale-[25%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

                <div className="absolute top-6 left-6 flex items-center gap-2">
                  <span className="w-2 h-2 bg-sky-500 rounded-full animate-pulse" />
                  <span className="text-xs tracking-[3px] font-semibold">
                    TRAINER {trainer.number}
                  </span>
                </div>

                <div className="absolute top-6 right-6 border border-white/30 bg-black/40 backdrop-blur-md px-4 py-3 text-center">
                  <h3 className="text-2xl font-anton text-sky-400">
                    {trainer.experience}
                  </h3>
                  <p className="text-[9px] tracking-widest text-gray-300">
                    YEARS
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-7">

                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '45px' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-[3px] bg-sky-500 mb-5"
                  />

                  <p className="text-sky-400 text-[10px] md:text-xs tracking-[3px] font-bold mb-3">
                    {trainer.role}
                  </p>

                  <h2 className="text-3xl md:text-4xl font-anton tracking-wide">
                    {trainer.name}
                  </h2>

                  <p className="text-gray-300 text-xs mt-3">
                    {trainer.qualification}
                  </p>

                </div>

              </div>

              <div className="p-7">

                <div className="flex items-center justify-between mb-5">

                  <span className="text-gray-500 text-[10px] tracking-[3px] uppercase">
                    Area Of Expertise
                  </span>

                  <span className="text-sky-400 text-xs font-semibold">
                    {trainer.number}
                  </span>

                </div>

                <h3 className="text-lg font-bold uppercase tracking-wide mb-3">
                  {trainer.specialty}
                </h3>

                <p className="text-gray-400 text-sm leading-7 min-h-[84px]">
                  {trainer.description}
                </p>

                <div className="flex items-center justify-between mt-7 pt-5 border-t border-white/10">

                  <span className="text-xs text-gray-400 uppercase tracking-widest">
                    RAJA FITNESS STUDIO
                  </span>

                  <a
                    href="#"
                    aria-label={`${trainer.name} Instagram`}
                    className="w-10 h-10 flex items-center justify-center border border-white/20 text-white hover:bg-sky-500 hover:text-black hover:border-sky-500 transition-all duration-300"
                  >
                    <FaInstagram size={16} />
                  </a>

                </div>

              </div>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-sky-500 group-hover:w-full transition-all duration-700" />

            </motion.div>

          ))}

        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-20 border border-white/10 bg-white/[0.02] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8"
        >

          <div className="text-center md:text-left">
            <p className="text-sky-400 text-xs tracking-[4px] mb-3 uppercase">
              Your Transformation Starts Here
            </p>

            <h2 className="text-3xl md:text-4xl font-anton uppercase">
              Train With The <span className="text-sky-500">Best.</span>
            </h2>

            <p className="text-gray-400 text-sm mt-3">
              Get expert guidance and take your fitness journey to the next level.
            </p>
          </div>

          <motion.a
            href="/contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-4 bg-sky-500 text-black px-8 py-5 text-sm font-bold uppercase tracking-widest hover:bg-white transition-colors duration-300 whitespace-nowrap"
          >
            Join Our Gym
            <FaArrowUpRightFromSquare />
          </motion.a>

        </motion.div>

      </div>

    </section>
  )
}

export default Trainers
