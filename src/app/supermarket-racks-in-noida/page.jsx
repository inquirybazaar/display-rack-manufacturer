import NoidaAbout from '@/components/noida-rack/NoidaAbout'
import NoidaCategories from '@/components/noida-rack/NoidaCategories'
import NoidaContactSection from '@/components/noida-rack/NoidaContactSection'
import NoidaCustomSolution from '@/components/noida-rack/NoidaCustomSolution'
import NoidaFAQ from '@/components/noida-rack/NoidaFAQ'
import NoidaFeaturedProducts from '@/components/noida-rack/NoidaFeaturedProducts'
import NoidaHero from '@/components/noida-rack/NoidaHero'
import NoidaHowWeWork from '@/components/noida-rack/NoidaHowWeWork'
import NoidaIndustries from '@/components/noida-rack/NoidaIndustries'
import NoidaManufacturing from '@/components/noida-rack/NoidaManufacturing'
import NoidaProjects from '@/components/noida-rack/NoidaProjects'
import NoidaShowcase from '@/components/noida-rack/NoidaShowcase'
import NoidaTestimonials from '@/components/noida-rack/NoidaTestimonials'
import NoidaWhyChooseUs from '@/components/noida-rack/NoidaWhyChooseUs'
import React from 'react'

export const metadata = {
  title: 'Supermarket Rack Manufacturer in Noida | Arya Insulation',
  description:
    'Find supermarket rack solutions in Noida for grocery stores, mini marts and retail outlets. Get customised shelving, layout planning and installation support.',
  keywords: [
    'Supermarket Rack Manufacturer in Noida',
    'Supermarket Display Rack in Noida',
    'Grocery Rack Manufacturer',
    'Gondola Rack',
    'Kirana Store Rack',
    'Departmental Store Rack',
  ],
  alternates: {
    canonical: "/supermarket-racks-in-noida",
  },
}

export default function page() {
  return (
    <>
      <NoidaHero />
      <NoidaManufacturing />
      <NoidaIndustries />
      <NoidaWhyChooseUs />
      <NoidaFeaturedProducts />
      <NoidaAbout />
      <NoidaTestimonials />
      <NoidaCategories />
      <NoidaCustomSolution />
      <NoidaProjects />
      <NoidaShowcase />
      <NoidaHowWeWork />
      <NoidaFAQ />
      <NoidaContactSection />
    </>
  )
}
