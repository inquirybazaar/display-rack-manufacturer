import React from 'react'
import Sitemap from './Sitemap'

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const metadata = {
    title: "Supermarket Rack Website Sitemap | Arya Insulation",
    description:
        "Browse the Arya Insulation sitemap to find supermarket rack pages, product solutions, company information, articles, gallery and contact details.",
    alternates: {
        canonical: "/sitemap",
    },
};

export default function page() {
    return (
        <Sitemap />
    )
}
