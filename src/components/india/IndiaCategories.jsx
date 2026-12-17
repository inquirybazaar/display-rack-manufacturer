
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import Link from "next/link";
import categories from "@/utils/data";

const descriptions = [
    "Wall-mounted racks, double-sided racks and grocery shelving for kirana stores and general stores.",
    "Gondola shelving and display racks for larger retail formats and departmental stores.",
    "Space-efficient racks for compact stores, convenience shops and mini marts.",
    "Organised shelving for medicines, healthcare products and pharmacy essentials.",
    "Display solutions for fresh produce, fruits, vegetables and organic products.",
    "Product shelving for packaged snacks, bakery items and beverages.",
    "Display shelving for mobile phones, accessories and electronic products.",
    "Organised display racks for cosmetics, skincare and personal care products.",
    "Product display solutions for books, stationery, toys and gift items.",
    "Functional shelving for hardware products, paints, tools and home improvement supplies."
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function IndiaCategories() {
  return (
    <section className="relative isolate w-full overflow-hidden bg-[#fbfcff] px-4 py-7 sm:px-6 lg:px-9 lg:py-16">

      {/* BACKGROUND DECORATIONS */}

      <div className="pointer-events-none absolute -left-40 top-0 -z-10 h-[400px] w-[450px] rounded-full bg-[#fff2e9] opacity-60 blur-[110px]" />

      <div className="pointer-events-none absolute -right-40 top-20 -z-10 h-[450px] w-[500px] rounded-full bg-[#eaf3ff] opacity-70 blur-[110px]" />

      <div className="mx-auto max-w-[1750px]">

        {/* =====================================
            SECTION HEADER
        ===================================== */}

        <div className="relative mb-8 lg:mb-9">

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl font-extrabold leading-[1.12] tracking-tight text-[#102443] sm:text-4xl lg:text-[55px]">
              Our Product <span className="text-[#f4510b]">Categories</span>
            </h2>
            <div className="mt-3 h-[6px] max-w-[320px] rounded-full bg-[#ff6900]" />
            <p className="mt-5 text-sm text-[#354960] sm:text-lg">
              Explore our supermarket rack solutions for different business types.
            </p>
          </motion.div>
        </div>

        {/* =====================================
            STORE TYPE CARDS
        ===================================== */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-5"
        >

          {categories.map((category, index) => (
            <motion.article
              key={category.slug}
              variants={cardVariants}
              whileHover={{ y: -7, transition: { duration: 0.3 } }}
              className="group flex min-w-0 flex-col overflow-hidden rounded-[29px] border border-[#edf0f4] bg-white shadow-[0_9px_22px_rgba(20,40,65,0.09)] transition-shadow duration-300 hover:shadow-[0_18px_35px_rgba(20,40,65,0.13)]"
            >
              <Link href={`/${category.slug}`} className="flex h-full flex-col">
                <div className="relative h-[230px] w-full overflow-hidden">
                  <Image
                    src={category.png}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 33vw, 20vw"
                    className="object-contain p-4 transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col px-5 pb-6 pt-4">
                  <h3 className="text-[19px] font-extrabold leading-[1.25] tracking-tight text-[#102443]">
                    {category.name}
                  </h3>
                  <div className="my-3 h-[5px] w-[68px] rounded-full bg-[#ff6900] transition-all duration-300 group-hover:w-[95px]" />
                  <p className="text-[15px] leading-[1.55] text-[#182b43]">
                    {descriptions[index]}
                  </p>
                </div>
              </Link>
            </motion.article>
          ))}

        </motion.div>

      </div>

    </section>
  );
}
