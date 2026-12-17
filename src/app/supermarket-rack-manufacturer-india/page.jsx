import IndiaAbout from '@/components/india/IndiaAbout'
import IndiaCategories from '@/components/india/IndiaCategories'
import IndiaContactSection from '@/components/india/IndiaContactSection'
import IndiaCustomSolution from '@/components/india/IndiaCustomSolution'
import IndiaFAQ from '@/components/india/IndiaFAQ'
import IndiaFeaturedProducts from '@/components/india/IndiaFeaturedProducts'
import IndiaHero from '@/components/india/IndiaHero'
import IndiaHowWeWork from '@/components/india/IndiaHowWeWork'
import IndiaIndustries from '@/components/india/IndiaIndustries'
import IndiaManufacturing from '@/components/india/IndiaManufacturing'
import IndiaProjects from '@/components/india/IndiaProjects'
import IndiaShowcase from '@/components/india/IndiaShowcase'
import IndiaTestimonials from '@/components/india/IndiaTestimonials'
import IndiaWhyChooseUs from '@/components/india/IndiaWhyChooseUs'
import React from 'react'

export const metadata = {
  title: 'Supermarket Rack Manufacturer in India | Arya Insulation',
  description:
    'Custom supermarket racks for grocery stores, mini marts and retail outlets in India. Get tailored rack layouts and display solutions from Arya Insulation.',
  keywords: [
    'Supermarket Rack Manufacturer',
    'Supermarket Rack Manufacturers in India',
    'Supermarket Display Rack',
    'Grocery Store Rack',
    'Gondola Rack',
    'Departmental Store Rack',
    'Kirana Store Rack',
  ],
  alternates: {
    canonical: "/supermarket-rack-manufacturer-india",
  },
}

export default function page() {
  return (
    <>
      <IndiaHero />
      <IndiaFeaturedProducts />
      <IndiaCustomSolution />
      <IndiaShowcase />
      <IndiaAbout />
      <IndiaManufacturing />
      <IndiaCategories />
      <IndiaWhyChooseUs />
      <IndiaHowWeWork />
      <IndiaIndustries />
      <IndiaTestimonials />
      <IndiaFAQ />
      <IndiaProjects />
      <IndiaContactSection />
    </>
  )
}
