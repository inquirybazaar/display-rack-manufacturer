import GhaziabadAbout from '@/components/ghaziabad-rack/GhaziabadAbout'
import GhaziabadCategories from '@/components/ghaziabad-rack/GhaziabadCategories'
import GhaziabadContactSection from '@/components/ghaziabad-rack/GhaziabadContactSection'
import GhaziabadCustomSolution from '@/components/ghaziabad-rack/GhaziabadCustomSolution'
import GhaziabadFAQ from '@/components/ghaziabad-rack/GhaziabadFAQ'
import GhaziabadFeaturedProducts from '@/components/ghaziabad-rack/GhaziabadFeaturedProducts'
import GhaziabadHero from '@/components/ghaziabad-rack/GhaziabadHero'
import GhaziabadHowWeWork from '@/components/ghaziabad-rack/GhaziabadHowWeWork'
import GhaziabadIndustries from '@/components/ghaziabad-rack/GhaziabadIndustries'
import GhaziabadManufacturing from '@/components/ghaziabad-rack/GhaziabadManufacturing'
import GhaziabadProjects from '@/components/ghaziabad-rack/GhaziabadProjects'
import GhaziabadShowcase from '@/components/ghaziabad-rack/GhaziabadShowcase'
import GhaziabadTestimonials from '@/components/ghaziabad-rack/GhaziabadTestimonials'
import GhaziabadWhyChooseUs from '@/components/ghaziabad-rack/GhaziabadWhyChooseUs'
import React from 'react'

export const metadata = {
  title: 'Supermarket Rack Manufacturer in Ghaziabad | Arya Insulation',
  description:
    'Choose supermarket racks in Ghaziabad for grocery stores, mini marts and retail outlets. Get customised shelving, layout planning and installation support.',
  keywords: [
    'Supermarket Rack Manufacturer in Ghaziabad',
    'Supermarket Display Rack in Ghaziabad',
    'Grocery Store Rack',
    'Gondola Rack',
    'Kirana Store Rack',
    'Departmental Store Rack',
  ],
  alternates: {
    canonical: "/supermarket-rack-manufacturer-ghaziabad",
  },
}

export default function page() {
  return (
    <>
      <GhaziabadHero />
      <GhaziabadWhyChooseUs />
      <GhaziabadFeaturedProducts />
      <GhaziabadHowWeWork />
      <GhaziabadShowcase />
      <GhaziabadCategories />
      <GhaziabadProjects />
      <GhaziabadAbout />
      <GhaziabadIndustries />
      <GhaziabadManufacturing />
      <GhaziabadTestimonials />
      <GhaziabadCustomSolution />
      <GhaziabadFAQ />
      <GhaziabadContactSection />
    </>
  )
}
