// import { useState } from 'react'
import Hero from "./Component/hero/Hero"
import Header from "./Component/Header/Header"
import HowItWork from "./Component/HowItWork/HowItWork"
import Footer from "./Component/Footer/Footer"
import Features from "./Component/features/Features"
import DemoSection from "./Component/demoSec/DemoSection"
import './App.css'

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <HowItWork />
      <Features />
      <DemoSection />
      <Footer />
    </>
  )
}

export default Home;
