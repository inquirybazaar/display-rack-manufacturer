import React from 'react'
import Gallery from './Gallery'

export const metadata = {
    title: "Supermarket Rack Project Gallery | Arya Insulation",
    description:
        "View supermarket rack projects and display ideas from Arya Insulation. Explore rack layouts for grocery, pharmacy and retail stores across Delhi NCR.",
    alternates: {
        canonical: "/gallery",
    },
};

export default function page() {
    return (
        <Gallery />
    )
}
