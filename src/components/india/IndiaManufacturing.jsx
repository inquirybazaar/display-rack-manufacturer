
"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { FaLayerGroup, FaArrowRight } from "react-icons/fa";
import Link from "next/link";

export default function IndiaManufacturing() {
  return (
    <section className="relative isolate overflow-hidden bg-[#fcfcfd] px-4 py-6 sm:px-6 lg:px-10 lg:py-16">

      {/* Background decoration */}

      <div className="pointer-events-none absolute -right-32 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#fff0e5] blur-[100px]" />

      <div className="mx-auto max-w-[1750px]">

        {/* ==================================
            TOP HERO AREA
        ================================== */}

        <div className="relative min-h-[430px] lg:min-h-[435px]">

          {/* LEFT CONTENT */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full pt-2 lg:w-[55%]"
          >

            <div className="mb-4 inline-flex items-center gap-3 rounded-full bg-[#ffede2] px-5 py-2">
              <FaLayerGroup className="text-[18px] text-[#f45d0a]" />
              <h2 className="text-xs font-extrabold uppercase tracking-wide text-[#102443] sm:text-sm">
                Our Manufacturing
              </h2>
            </div>

            <h3 className="max-w-[800px] text-3xl font-extrabold leading-[1.1] tracking-tight text-[#102443] sm:text-5xl">
              Crafted for
              <span className="block text-[#e84b0b]">Modern Retail</span>
            </h3>

            <div className="mt-4 h-[7px] max-w-[385px] rounded-full bg-[#ff6900]" />

            <div className="mt-6 max-w-[760px] space-y-4 text-sm leading-[1.75] text-[#354960] sm:text-base">
              <p>We focus on creating durable shelving systems designed for smarter retail spaces and better product presentation.</p>
              <p>Our supermarket racks are developed around practical store requirements, with attention to rack structure, shelf configurations, product accessibility and overall functionality.</p>
              <p>From compact kirana store shelving to larger supermarket gondola arrangements, we help businesses explore rack solutions suited to their operational needs.</p>
            </div>

            <Link
              href="/our-products"
              className="mt-7 inline-flex items-center justify-center gap-3 rounded-[20px] bg-[#ff6500] px-8 py-4 text-sm font-extrabold text-white shadow-[0_10px_25px_rgba(255,101,0,0.18)] transition-colors hover:bg-[#e95700] sm:text-lg"
            >
              Explore Our Collection
              <FaArrowRight className="ml-1" />
            </Link>

          </motion.div>

          {/* RIGHT HERO IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative mt-10 h-[280px] w-full overflow-hidden rounded-[55px_12px_55px_55px] border-l-[3px] border-[#ff6900] shadow-sm sm:h-[360px] lg:absolute lg:-right-10 lg:-top-16 lg:mt-0 lg:h-[450px] lg:w-[52%] lg:rounded-[100px_0_0_170px]"
            style={{
              clipPath: "polygon(12% 0, 100% 0, 100% 100%, 42% 100%, 0 48%, 4% 24%)",
            }}
          >

            <Image
              src="/how-we.webp"
              alt="Supermarket racks by Arya Insulation"
              fill
                            sizes="(max-width: 1024px) 100vw, 52vw"
              className="object-cover object-center"
            />

          </motion.div>

        </div>

      </div>
    </section>
  );
}
