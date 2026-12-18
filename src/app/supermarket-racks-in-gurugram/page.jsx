import GurgaonAbout from '@/components/gurgaon-rack/GurgaonAbout'
import GurgaonCategories from '@/components/gurgaon-rack/GurgaonCategories'
import GurgaonContactSection from '@/components/gurgaon-rack/GurgaonContactSection'
import GurgaonCustomSolution from '@/components/gurgaon-rack/GurgaonCustomSolution'
import GurgaonFAQ from '@/components/gurgaon-rack/GurgaonFAQ'
import GurgaonFeaturedProducts from '@/components/gurgaon-rack/GurgaonFeaturedProducts'
import GurgaonHero from '@/components/gurgaon-rack/GurgaonHero'
import GurgaonHowWeWork from '@/components/gurgaon-rack/GurgaonHowWeWork'
import GurgaonIndustries from '@/components/gurgaon-rack/GurgaonIndustries'
import GurgaonManufacturing from '@/components/gurgaon-rack/GurgaonManufacturing'
import GurgaonProjects from '@/components/gurgaon-rack/GurgaonProjects'
import GurgaonShowcase from '@/components/gurgaon-rack/GurgaonShowcase'
import GurgaonTestimonials from '@/components/gurgaon-rack/GurgaonTestimonials'
import GurgaonWhyChooseUs from '@/components/gurgaon-rack/GurgaonWhyChooseUs'
import React from 'react'

export const metadata = {
  title: 'Supermarket Rack Manufacturer in Gurgaon | Arya Insulation',
  description:
    'Get supermarket racks in Gurgaon for grocery stores, supermarkets and retail outlets. Arya Insulation offers customised shelving and layout support.',
  keywords: [
    'Supermarket Rack Manufacturer in Gurgaon',
    'Supermarket Rack Manufacturer in Gurugram',
    'Supermarket Display Rack',
    'Grocery Store Rack',
    'Gondola Rack',
    'Retail Store Shelving',
  ],
  alternates: {
    canonical: "/supermarket-racks-in-gurugram",
  },
}

export default function page() {
  return (
    <>
      <GurgaonHero />
      <GurgaonShowcase />
      <GurgaonCategories />
      <GurgaonAbout />
      <GurgaonCustomSolution />
      <GurgaonFeaturedProducts />
      <GurgaonIndustries />
      <GurgaonHowWeWork />
      <GurgaonManufacturing />
      <GurgaonTestimonials />
      <GurgaonWhyChooseUs />
      <GurgaonProjects />
      <GurgaonFAQ />
      <GurgaonContactSection />
    </>
  )
}
