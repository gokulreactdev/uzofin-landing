import { useState } from 'react'
import { SoundProvider } from '@/context/SoundContext'
import { ReadyContext } from '@/context/ReadyContext'
import useSmoothScroll from '@/hooks/useSmoothScroll'

import Preloader from '@/components/ui/Preloader/Preloader'
import SoundToggle from '@/components/ui/SoundToggle/SoundToggle'
import Navbar from '@/components/layout/Navbar/Navbar'
import Footer from '@/components/layout/Footer/Footer'

import Hero from '@/components/sections/Hero/Hero'
import Partners from '@/components/sections/Partners/Partners'
import Stats from '@/components/sections/Stats/Stats'
import Suite from '@/components/sections/Suite/Suite'
import ApiBanner from '@/components/sections/ApiBanner/ApiBanner'
import WhyUs from '@/components/sections/WhyUs/WhyUs'
import Industry from '@/components/sections/Industry/Industry'
import Cta from '@/components/sections/Cta/Cta'

export default function App() {
  const [ready, setReady] = useState(false)
  useSmoothScroll(ready)

  return (
    <SoundProvider>
      <ReadyContext.Provider value={ready}>
        <Preloader onDone={() => setReady(true)} />
        <Navbar />
        <main id="top">
          <Hero />
          <Partners />
          <Stats />
          <Suite />
          <ApiBanner />
          <WhyUs />
          <Industry />
          <Cta />
        </main>
        <Footer />
        <SoundToggle />
      </ReadyContext.Provider>
    </SoundProvider>
  )
}
