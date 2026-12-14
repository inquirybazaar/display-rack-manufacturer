import StatsSection from '@/components/delhi/StatsSection'
import NodiaFAQ from '@/components/noida/NodiaFAQ'
import NoidaAreas from '@/components/noida/NoidaAreas'
import NoidaPackages from '@/components/noida/NoidaPackages'
import NoidaPlanningGuide from '@/components/noida/NoidaPlanningGuide'
import NoidaContactSection from '@/components/noida/NoidaContactSection'
import NoidaRackChecklist from '@/components/noida/NoidaRackChecklist'
import RackProductGuide from '@/components/noida/RackProductGuide'
import React from 'react'
import NoidaHero from '@/components/noida/NoidaHero'
import Products from '@/components/delhi/Products'
import NoidaTestimonials from '@/components/noida/NoidaTestimonials'

export const metadata = {
  title: 'Supermarket Rack Manufacturer in Noida | Arya Insulation',
  description:
    'Arya Insulation offers supermarket rack in noida for retail stores. Ask about custom rack sizes, layouts and supply options across Delhi NCR.',
  alternates: {
    canonical: "/supermarket-racks-in-noida",
  },
}

export default function page() {
  return (
   <>
   <NoidaHero/>
   <StatsSection/>
   <NoidaPackages/>
   <NoidaRackChecklist/>
   <Products city={"Nodia"}/>
   <RackProductGuide/>
   <NoidaAreas/>
   <NoidaPlanningGuide/>
   <NodiaFAQ/>
   <NoidaTestimonials/>
   <NoidaContactSection/>
   </>
  )
}
