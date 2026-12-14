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
  title: 'Supermarket Racks in Noida | Manufacturer & Supplier',
  description:
    'Find supermarket racks in Noida for retail stores, grocery shops and departmental stores. Explore durable supermarket display racks and shelving systems.',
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
