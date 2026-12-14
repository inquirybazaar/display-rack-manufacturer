import AreasWeServe from '@/components/delhi/AreasWeServe'
import DelhiFAQ from '@/components/delhi/DelhiFAQ'
import DelhiHero from '@/components/delhi/DelhiHero'
import DelhiProjects from '@/components/delhi/DelhiProjects'
import DelhiPromise from '@/components/delhi/DelhiPromise'
import DelhiTestimonials from '@/components/delhi/DelhiTestimonials'
import HowItWorksDelhi from '@/components/delhi/HowItWorksDelhi'
import Products from '@/components/delhi/Products'
import RackPricingSection from '@/components/delhi/RackPricingSection'
import StatsSection from '@/components/delhi/StatsSection'
import WhyChooseUs from '@/components/delhi/WhyChooseUs'
import React from 'react'

export const metadata = {
  title: 'Supermarket Rack Manufacturer in Delhi | Arya Insulation',
  description:
    'Arya Insulation offers supermarket rack in delhi for retail stores. Ask about custom rack sizes, layouts and supply options across Delhi NCR.',
  alternates: {
    canonical: "/supermarket-racks-in-delhi",
  },
}

export default function page() {
  return (
    <>
      <DelhiHero />
      <StatsSection />
      <Products city={"delhi"} />
      <WhyChooseUs />
      <AreasWeServe />
      <RackPricingSection />
      <DelhiPromise />
      <HowItWorksDelhi />
      <DelhiProjects />
      <DelhiTestimonials />
      <DelhiFAQ />
    </>
  )
}
