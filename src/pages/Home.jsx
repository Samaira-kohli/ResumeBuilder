import React from 'react'
import Hero from '../components/home/Hero'
import Testimonial from '../components/home/Testimonial'
import CallToAction from '../components/home/CallToAction'
import Footer from '../components/home/Footer'
import Features from '../components/home/Features'
import HowItWorks from '../components/home/HowItWorks'

const Home = () => {
  return (
    <>
    <Hero/>
    <Features/>
    <HowItWorks/>
    <Testimonial/>
    <CallToAction/>
    <Footer/>
    </>
  )
}

export default Home