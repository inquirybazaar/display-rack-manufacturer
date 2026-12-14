import React from 'react'
import Articles from './Articles'


export const metadata = {
  title: "Supermarket Rack Guides & Store Setup Tips | Arya Insulation",
  description:
    "Read Arya Insulation articles about supermarket rack planning, store layouts and display solutions. Explore practical ideas for organising retail spaces.",
  alternates: {
    canonical: "/our-articles",
  },
};

export default function page() {
    return (
        <Articles />
    )
}
