
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  ArrowUpRight,
  Puzzle,
  Users,
  Ruler,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import InquiryPopup from "@/components/layout/InquiryPopup";

const items = [
  { icon: Puzzle, title: "Customised rack solutions" },
  { icon: Users, title: "Expert layout consultation" },
  { icon: Ruler, title: "Rack configuration planning" },
  { icon: Wrench, title: "Free layout and installation across Delhi NCR" },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function GurgaonCustomSolution() {
  const [openPopup, setOpenPopup] = useState(false);

  return (
    <section className="relative w-full overflow-hidden bg-white px-5 py-6 sm:px-8 sm:py-8  ">

      <div className="mx-auto max-w-[1550px]">

        {/* HEADER */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="mb-14 text-center lg:mb-16"
        >
          <motion.h2
            variants={reveal}
            className="text-3xl font-extrabold leading-tight tracking-tight text-[#102443] sm:text-4xl"
          >
            Need a Custom{" "}
            <span className="text-[#f36b0b]">Supermarket Rack Solution?</span>
          </motion.h2>

          <motion.p
            variants={reveal}
            className="mx-auto mt-4 max-w-[900px] text-base text-[#46546c] sm:text-lg"
          >
            A well-planned supermarket needs suitable shelves, accessible product displays and effective use of available floor space. Arya Insulation helps Gurgaon businesses explore customised supermarket rack arrangements according to their store requirements.</motion.p>
        </motion.div>

        {/* MAIN CONTENT */}

        <div className="grid grid-cols-1 items-center gap-5 lg:grid-cols-[0.95fr_1.25fr] md:gap-8">

          {/* LEFT IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: -55 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="relative mx-auto w-full max-w-[650px] pb-8 pr-5 sm:pb-6 sm:pr-7 lg:pb-4"
          >

            {/* DECORATIVE BACKGROUND */}

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute -left-3 -top-5 h-44 w-44 rounded-[40px] bg-[#fff0e5] sm:h-56 sm:w-56"
            />

            <div className="absolute -bottom-2 -right-1 h-48 w-48 rounded-full bg-[#eaf7e7] blur-3xl opacity-70" />

            {/* MAIN IMAGE */}

            <motion.div
              whileHover={{ scale: 1.015 }}
              transition={{ duration: 0.5 }}
              className="relative z-10 aspect-[1.13/1] overflow-hidden rounded-[30px] shadow-[0_20px_50px_rgba(0,0,0,0.15)] sm:rounded-[38px]"
            >
              <Image
                src="/why1.webp"
                alt="Modern supermarket with professionally installed grocery display racks"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </motion.div>

          </motion.div>

          {/* RIGHT PROMISE LIST */}

          <div className="relative">

            {/* VERTICAL TIMELINE */}

            <div className="absolute bottom-3 left-[18px] top-3 w-[5px] rounded-full bg-[#e7e8ec] sm:left-[20px]" />

            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "38%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.3 }}
              className="absolute left-[18px] top-3 z-10 w-[5px] rounded-full bg-[#f36b0b] sm:left-[20px]"
            />

            {/* PROMISE ITEMS */}

            <motion.div
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: 0.17 },
                },
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="relative"
            >
              {items.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={reveal}
                    className={`relative flex items-center gap-5 border-b border-[#e1e4e9] py-6 pl-12 sm:gap-8 sm:pl-[76px] ${index === items.length - 1 ? "border-b-0" : ""}`}
                  >
                    <div className="flex h-[48px] w-[48px] shrink-0 items-center justify-center rounded-2xl bg-[#fff0e5] text-[#f36b0b]">
                      <Icon size={28} />
                    </div>
                    <h3 className="text-lg font-extrabold leading-tight text-[#102443]">
                      {item.title}
                    </h3>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setOpenPopup(true)}
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-[#f36b0b] px-7 py-4 text-sm font-extrabold text-white transition-colors hover:bg-[#102443]"
          >
            Get a Free Quote <ArrowUpRight size={18} />
          </button>
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-3 rounded-lg border-2 border-[#102443] px-7 py-4 text-sm font-extrabold text-[#102443] transition-colors hover:bg-[#102443] hover:text-white"
          >
            <Phone size={18} /> Contact Our Team
          </Link>
        </div>
      </div>

      {openPopup && <InquiryPopup onClose={() => setOpenPopup(false)} />}
    </section>
  );
}
