
'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Ruler, Weight, RotateCcw, Activity } from 'lucide-react'

    const BMICalculator = () => {
    const [height, setHeight] = useState(175)
    const [weight, setWeight] = useState(70)

    const bmi = weight / ((height / 100) ** 2)

    const getStatus = () => {
        if (bmi < 18.5) return 'Underweight'
        if (bmi < 25) return 'Normal Weight'
        if (bmi < 30) return 'Overweight'
        return 'Obese'
    }

    const getColor = () => {
        if (bmi < 18.5) return 'text-yellow-400'
        if (bmi < 25) return 'text-green-400'
        if (bmi < 30) return 'text-orange-400'
        return 'text-red-400'
    }

    const reset = () => {
        setHeight(175)
        setWeight(70)
    }

  return (
    <section className="bg-[#070b10] text-white px-6 md:px-16 py-20">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <span className="text-sky-400 text-xs tracking-[5px] uppercase">
            Know Your Numbers
          </span>

          <h2 className="text-4xl md:text-6xl font-anton uppercase mt-4">
            BMI <span className="text-sky-500">CALCULATOR.</span>
          </h2>

          <p className="text-gray-400 text-sm mt-4">
            Measure your body mass index and understand your fitness range.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-[1.4fr_0.8fr] border border-white/10">

          <div className="p-6 md:p-10 space-y-10">

            {/* HEIGHT */}

            <div>
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-3">
                  <Ruler className="text-sky-400" size={20} />
                  <span className="text-sm uppercase tracking-widest">Height</span>
                </div>

                <div className="text-2xl font-anton text-sky-400">
                  {height} <span className="text-xs text-gray-400">CM</span>
                </div>
              </div>

              <input
                type="range"
                min="120"
                max="220"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />

              <div className="flex justify-between text-[10px] text-gray-500 mt-3 tracking-wider">
                <span>120 CM</span>
                <span>170 CM</span>
                <span>220 CM</span>
              </div>

              <div className="flex justify-between mt-3 px-1">
                {Array.from({ length: 21 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-px ${i % 5 === 0 ? 'h-4 bg-sky-400' : 'h-2 bg-white/20'}`}
                  />
                ))}
              </div>
            </div>

            {/* WEIGHT */}

            <div>
              <div className="flex justify-between items-center mb-5">
                <div className="flex items-center gap-3">
                  <Weight className="text-sky-400" size={20} />
                  <span className="text-sm uppercase tracking-widest">Weight</span>
                </div>

                <div className="text-2xl font-anton text-sky-400">
                  {weight} <span className="text-xs text-gray-400">KG</span>
                </div>
              </div>

              <input
                type="range"
                min="30"
                max="180"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />

              <div className="flex justify-between text-[10px] text-gray-500 mt-3 tracking-wider">
                <span>30 KG</span>
                <span>105 KG</span>
                <span>180 KG</span>
              </div>

              <div className="flex justify-between mt-3 px-1">
                {Array.from({ length: 21 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-px ${i % 5 === 0 ? 'h-4 bg-sky-400' : 'h-2 bg-white/20'}`}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={reset}
              className="flex items-center gap-2 text-xs text-gray-400 hover:text-sky-400 transition-colors uppercase tracking-widest"
            >
              <RotateCcw size={14} />
              Reset Measurements
            </button>

          </div>

          {/* RESULT */}

          <div className="relative bg-[#0c1622] border-t md:border-t-0 md:border-l border-white/10 p-8 flex flex-col justify-center items-center text-center overflow-hidden">

            <div className="absolute w-48 h-48 bg-sky-500/10 blur-[80px] rounded-full" />

            <div className="relative z-10">

              <div className="w-12 h-12 rounded-full bg-sky-500/10 flex items-center justify-center mx-auto mb-5">
                <Activity className="text-sky-400" size={23} />
              </div>

              <p className="text-xs tracking-[4px] text-gray-400 uppercase">
                Your BMI Score
              </p>

              <motion.h3
                key={bmi.toFixed(1)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-6xl font-anton text-sky-400 mt-5"
              >
                {bmi.toFixed(1)}
              </motion.h3>

              <div className={`mt-5 text-sm uppercase tracking-widest font-semibold ${getColor()}`}>
                {getStatus()}
              </div>

              <div className="w-full h-1.5 bg-white/10 rounded-full mt-8 overflow-hidden">
                <motion.div
                  animate={{ width: `${Math.min(Math.max((bmi / 40) * 100, 0), 100)}%` }}
                  className="h-full bg-sky-400 rounded-full"
                />
              </div>

              <p className="text-[11px] text-gray-500 mt-6 leading-6">
                BMI is a general screening measure, not a complete assessment
                of your health or fitness.
              </p>

            </div>

          </div>

        </div>

        <p className="text-center text-[10px] text-gray-600 mt-6 tracking-wider">
          BMI = WEIGHT (KG) ÷ HEIGHT (M)²
        </p>

      </div>
    </section>
  )
}

export default BMICalculator
