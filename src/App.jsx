import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import HighLights from './Components/HighLight';
import Model from './Components/Model';
import Features from './Components/Features';
import HowItWorks from './Components/HowItWorks';
import Footer from './Components/Footer';

import * as Sentry from '@sentry/react';


const App = () => {

  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <HighLights />
      <Model />
      <Features/>
      <HowItWorks/>
      <Footer/>
    
    </main>
  )
}

export default Sentry.withProfiler(App);