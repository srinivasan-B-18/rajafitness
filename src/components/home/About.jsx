
'use client'

import { img } from '@/app/assets/img'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'
import {
    ArrowUpRight,
    Dumbbell,
    Target,
    Users,
    ShieldCheck,
    CheckCircle2
} from 'lucide-react'

const About = () => {

    const features = [
        {
            icon: <Dumbbell size={21} />,
            title: 'Modern Equipment',
            description: 'Quality fitness equipment for effective workouts.'
        },
        {
            icon: <Users size={21} />,
            title: 'Expert Guidance',
            description: 'Professional support throughout your fitness journey.'
        },
        {
            icon: <Target size={21} />,
            title: 'Goal Focused',
            description: 'Training designed around your fitness goals.'
        },
        {
            icon: <ShieldCheck size={21} />,
            title: 'Supportive Environment',
            description: 'A welcoming space for every fitness level.'
        }
    ]

    return (
        <section className="relative w-full overflow-hidden bg-black text-white px-6 py-24 text-slate-900 md:px-12 lg:px-20">

            <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-sky-800/30 blur-3xl" />

            <div className="relative z-10 mx-auto max-w-7xl">
                <div className="mb-16 flex flex-col gap-4">

                    <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.3em] text-sky-600">
                        <span className="h-[2px] w-10 bg-sky-500" />
                        About Our Fitness Studio
                    </p>

                    <h2 className="font-anton text-4xl uppercase leading-tight tracking-wide sm:text-5xl lg:text-6xl">
                        About Ra<span className="text-sky-500">j</span>a{' '}
                        <span className="text-sky-500">F</span>itness{' '}
                        <span className="text-sky-500">S</span>tudio
                    </h2>

                    <p className="max-w-xl text-lg font-semibold uppercase tracking-wider text-slate-500">
                        Built on strength. Driven by purpose.
                    </p>

                </div>
                <div className="grid items-center gap-20 lg:grid-cols-2">

                    <div className="relative mx-auto w-full max-w-xl pb-12 pl-8 pr-10 pt-10">
                        <div className="absolute bottom-0 left-0 h-[75%] w-[80%] rounded-[40px] bg-sky-900 blur-xl" />

                        <div className="relative z-10 h-[420px] overflow-hidden rounded-[35px] shadow-2xl">
                            <Image
                                src={img.about_2}
                                fill
                                priority
                                alt="Fitness training at Raja Fitness Studio"
                                className="object-cover"
                                sizes="(max-width: 1024px) 90vw, 50vw"
                            />
                        </div>

                        <div className="absolute left-0 top-0 z-20 h-36 w-36 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-44 sm:w-44">
                            <Image
                                src={img.about_3}
                                fill
                                alt="Fitness workout"
                                className="object-cover"
                                sizes="176px"
                            />
                        </div>

                        <div className="absolute -bottom-2 right-0 z-20 h-36 w-36 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:h-44 sm:w-44">
                            <Image
                                src={img.about_1}
                                fill
                                alt="Gym training"
                                className="object-cover"
                                sizes="176px"
                            />
                        </div>

                        <div className="absolute bottom-14 left-12 z-30 flex items-center gap-3 rounded-2xl bg-sky-500 px-5 py-4 text-white shadow-xl">
                            <Dumbbell size={28} />
                            <div>
                                <p className="text-sm font-bold uppercase tracking-wider">
                                    Your Fitness
                                </p>
                                <p className="text-xs text-sky-100">
                                    Starts Here
                                </p>
                            </div>
                        </div>

                    </div>

                    <div className="flex flex-col gap-7">

                        <div>
                            <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-sky-600">
                                Welcome To Raja Fitness Studio
                            </p>

                            <h3 className="font-anton text-4xl uppercase leading-tight sm:text-5xl">
                                More Than Just A Gym.
                                <span className="block text-sky-500">
                                    A Stronger You.
                                </span>
                            </h3>
                        </div>

                        <p className="text-base leading-6 text-slate-400">
                            Fitness is more than lifting weights. It is about
                            building confidence, developing discipline and
                            creating a healthier lifestyle. At Raja Fitness
                            Studio, we aim to provide a welcoming environment
                            where everyone can work towards their fitness goals.
                        </p>

                        <div className="grid gap-5 sm:grid-cols-2">

                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="group flex gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 transition group-hover:bg-sky-500 group-hover:text-white">
                                        {feature.icon}
                                    </div>

                                    <div>
                                        <h4 className="mb-1 font-bold text-slate-900">
                                            {feature.title}
                                        </h4>
                                        <p className="text-xs leading-5 text-slate-500">
                                            {feature.description}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-6">

                            <Link
                                href="/about"
                                className="group flex items-center gap-3 rounded-full bg-sky-500 px-7 py-4 text-sm font-bold uppercase tracking-wider text-white transition hover:bg-sky-600"
                            >
                                Discover Our Story
                                <ArrowUpRight
                                    size={19}
                                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                                />
                            </Link>

                            <div className="flex items-center gap-2 text-sm font-semibold text-slate-500">
                                <CheckCircle2 size={19} className="text-sky-500" />
                                Fitness For Everyone
                            </div>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    )
}

export default About
