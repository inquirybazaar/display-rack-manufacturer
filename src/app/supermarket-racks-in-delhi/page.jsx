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
  title: 'Supermarket Racks in Delhi | Display Rack Manufacturer',
  description:
    'Buy supermarket racks in Delhi for grocery stores, retail outlets and supermarkets. Explore wall racks, gondola racks and customized display shelving.',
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
