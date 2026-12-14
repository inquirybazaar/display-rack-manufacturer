import React from "react";
import AllProducts from "@/components/product/AllProducts";

export const metadata = {
    title: "Supermarket Display Racks & Shelving | Arya Insulation",


    description:
        "Browse supermarket display racks and shelving from Arya Insulation. Explore solutions for grocery, pharmacy and retail stores, and request a custom layout.",
    alternates: {
        canonical: "/our-products",
    },
};

export default function Page() {
    return <AllProducts />;
}