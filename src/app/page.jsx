import React from 'react'
import Banner from '@/components/home/Banner'
import About from '@/components/home/About'
import Trainers from '@/components/home/Trainers'
import Plans from '@/components/home/Plans'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import GymGallery from '@/components/home/GymGallery'
import GymFacilities from '@/components/home/GymFacilities'
import BMICalculator from '@/components/home/BMICalculator'
import Contact from '@/components/home/Contact'
import Location from '@/components/home/Location'

const page = () => {
  return (
    <div className='w-full min-h-screen'>
      <Banner/>
      <About/>
      <Trainers/>
      <Plans/>
      <WhyChooseUs/>
      <GymGallery/>
      <GymFacilities/>
      <BMICalculator/>
      {/* <Contact/> */}
      <Location/>
    </div>
  )
}

export default page