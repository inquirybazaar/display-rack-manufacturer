import DelhiAbout from '@/components/delhi-rack/DelhiAbout'
import DelhiCategories from '@/components/delhi-rack/DelhiCategories'
import DelhiContactSection from '@/components/delhi-rack/DelhiContactSection'
import DelhiCustomSolution from '@/components/delhi-rack/DelhiCustomSolution'
import DelhiFAQ from '@/components/delhi-rack/DelhiFAQ'
import DelhiFeaturedProducts from '@/components/delhi-rack/DelhiFeaturedProducts'
import DelhiHero from '@/components/delhi-rack/DelhiHero'
import DelhiHowWeWork from '@/components/delhi-rack/DelhiHowWeWork'
import DelhiIndustries from '@/components/delhi-rack/DelhiIndustries'
import DelhiManufacturing from '@/components/delhi-rack/DelhiManufacturing'
import DelhiProjects from '@/components/delhi-rack/DelhiProjects'
import DelhiShowcase from '@/components/delhi-rack/DelhiShowcase'
import DelhiWhyChooseUs from '@/components/delhi-rack/DelhiWhyChooseUs'
import IndiaTestimonials from '@/components/india/IndiaTestimonials'
import React from 'react'

export const metadata = {
  title: 'Supermarket Rack Manufacturer in Delhi | Arya Insulation',
  description:
    'Looking for supermarket racks in Delhi? Arya Insulation offers custom gondola, grocery and retail shelving with layout planning and installation support.',
  keywords: [
    'Supermarket Rack Manufacturer in Delhi',
    'Supermarket Rack Manufacturers in Delhi',
    'Supermarket Display Rack in Delhi',
    'Grocery Store Rack',
    'Gondola Rack',
    'Kirana Store Rack',
  ],
  alternates: {
    canonical: "/supermarket-racks-in-delhi",
  },
}

export default function page() {
  return (
    <>
      <DelhiHero />
      <DelhiAbout />
      <DelhiCategories />
      <DelhiFeaturedProducts />
      <DelhiManufacturing />
      <DelhiIndustries />
      <DelhiCustomSolution />
      <DelhiWhyChooseUs />
      <DelhiShowcase />
      <DelhiHowWeWork />
      <DelhiProjects />
      <IndiaTestimonials />
      <DelhiFAQ />
      <DelhiContactSection />
    </>
  )
}
