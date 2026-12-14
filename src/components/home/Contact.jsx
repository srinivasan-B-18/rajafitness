
'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  MapPin,
  Phone,
  AtSign,
  Send,
  Dumbbell,
  Zap
} from 'lucide-react'

const Contact = () => {
  const details = [
    {
      icon: MapPin,
      title: 'FIND US',
      value: 'Meenambakkam, Chennai',
      href: 'https://maps.google.com/?q=Raja+Fitness+Studio+Meenambakkam'
    },
    {
      icon: Phone,
      title: 'CALL US',
      value: 'Contact Our Team',
      href: 'tel:+91XXXXXXXXXX'
    },
    {
  icon: AtSign,
  title: 'FOLLOW US',
  value: 'Instagram',
  href: 'https://instagram.com/'
}
  ]

  return (
    <section className="relative overflow-hidden bg-[#05080F] px-5 py-20 text-white sm:py-24 md:px-12 lg:px-20">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-sky-500/10 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-8 md:mb-16 md:flex-row md:items-end">

          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-5 flex items-center gap-3 text-xs font-bold tracking-[5px] text-blue-400"
            >
              <span className="h-[2px] w-10 bg-blue-500" />
              CONTACT / 04
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="text-5xl font-black uppercase leading-[0.9] tracking-tighter sm:text-7xl md:text-8xl"
            >
              LET'S
              <br />
              GET <span className="text-blue-500">STRONG.</span>
            </motion.h2>
          </div>

          <p className="max-w-xs text-sm leading-7 text-gray-400">
            Your next chapter starts here. Connect with our team
            and take the first step towards your strongest self.
          </p>

        </div>

        {/* Main Grid */}
        <div className="grid gap-6 lg:grid-cols-12">

          {/* Left Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="group relative min-h-[430px] overflow-hidden rounded-3xl border border-white/10 bg-[#101827] lg:col-span-5"
          >

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(37,99,235,0.35),transparent_55%)]" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#05080F] via-transparent to-transparent" />

            <div className="absolute right-0 top-0 p-7">
              <Zap size={35} className="text-blue-400" />
            </div>

            <div className="absolute left-7 top-10 z-10">
              <p className="text-xs font-bold tracking-[4px] text-blue-400">
                NO EXCUSES.
              </p>

              <h3 className="mt-4 text-4xl font-black uppercase leading-tight sm:text-5xl">
                YOUR
                <br />
                TIME IS
                <br />
                <span className="text-blue-500">NOW.</span>
              </h3>
            </div>

            <div className="absolute -bottom-24 -right-16 h-64 w-64 rounded-full border-[35px] border-blue-500/10 transition duration-700 group-hover:scale-125" />

            <div className="absolute bottom-8 left-7 right-7 z-10">
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/30 bg-blue-500/10 text-blue-400">
                <Dumbbell size={30} />
              </div>

              <h4 className="text-2xl font-black uppercase">
                RAJA FITNESS STUDIO
              </h4>

              <p className="mt-2 text-sm text-gray-400">
                Stronger Every Day. Better Every Version.
              </p>
            </div>

          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-white/10 bg-[#0B111E] p-6 sm:p-8 md:p-10 lg:col-span-7"
          >

            <div className="mb-9 flex items-start justify-between">
              <div>
                <p className="text-xs font-bold tracking-[3px] text-blue-400">
                  HAVE A QUESTION?
                </p>

                <h3 className="mt-3 text-3xl font-black uppercase">
                  Talk to us<span className="text-blue-500">.</span>
                </h3>
              </div>

              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600/10 text-blue-400">
                <ArrowUpRight size={25} />
              </div>
            </div>

            <form
              action="https://formsubmit.co/YOUR_EMAIL@example.com"
              method="POST"
              className="space-y-7"
            >
              <input
                type="hidden"
                name="_subject"
                value="New Raja Fitness Studio Enquiry"
              />

              <div className="grid gap-7 sm:grid-cols-2">

                <div>
                  <label className="mb-3 block text-xs font-bold tracking-widest text-gray-500">
                    YOUR NAME
                  </label>

                  <input
                    required
                    name="name"
                    type="text"
                    placeholder="Enter your name"
                    className="w-full border-b border-white/15 bg-transparent pb-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs font-bold tracking-widest text-gray-500">
                    PHONE NUMBER
                  </label>

                  <input
                    required
                    name="phone"
                    type="tel"
                    placeholder="+91 00000 00000"
                    className="w-full border-b border-white/15 bg-transparent pb-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                  />
                </div>

              </div>

              <div>
                <label className="mb-3 block text-xs font-bold tracking-widest text-gray-500">
                  EMAIL ADDRESS
                </label>

                <input
                  required
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  className="w-full border-b border-white/15 bg-transparent pb-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-3 block text-xs font-bold tracking-widest text-gray-500">
                  YOUR MESSAGE
                </label>

                <textarea
                  required
                  name="message"
                  rows={3}
                  placeholder="Tell us about your fitness goals..."
                  className="w-full resize-none border-b border-white/15 bg-transparent pb-4 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-between rounded-xl bg-blue-600 px-6 py-5 text-sm font-black tracking-widest transition duration-300 hover:bg-blue-500"
              >
                SEND MESSAGE

                <Send
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-2"
                />
              </button>

            </form>
          </motion.div>

        </div>

        {/* Contact Details */}
        <div className="mt-10 grid gap-7 border-t border-white/10 pt-8 sm:grid-cols-3">

          {details.map((item, index) => {
            const Icon = item.icon

            return (
              <a
                key={index}
                href={item.href}
                target={index !== 1 ? '_blank' : undefined}
                rel={index !== 1 ? 'noreferrer' : undefined}
                className="group flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400 transition duration-300 group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={21} />
                </div>

                <div>
                  <p className="text-[10px] font-bold tracking-widest text-gray-500">
                    {item.title}
                  </p>

                  <p className="mt-1 text-sm font-semibold transition group-hover:text-blue-400">
                    {item.value}
                  </p>
                </div>

              </a>
            )
          })}

        </div>

      </div>
    </section>
  )
}

export default Contact
