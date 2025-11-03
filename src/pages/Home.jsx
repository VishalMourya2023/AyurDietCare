import React from 'react'
import Header from '../Components/Header'
import HeroSection from '../Components/HeroSection'
import KeyFeatures from '../Components/KeyFeatures'
import HowItWorks from '../Components/HowItsWork'
import DoctorsSection from '../Components/DoctorsDietitiansSection'
import Testimonials from '../Components/Testimonials'
import Footer from '../Components/Footer'

const Home = () => {
  return (
    <>
      <Header />
      <HeroSection/>
      <KeyFeatures />
      <HowItWorks />
      <DoctorsSection/>
      <Testimonials/>
      <Footer/>
    </>
  )
}

export default Home
