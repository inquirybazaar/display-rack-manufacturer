
"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Weight,
  Layers3,
  Puzzle,
  Store,
} from "lucide-react";

const reasons = [
  {
    icon: Weight,
    title: "Built for Lasting Strength",
    text: "Our display racks are designed with durable materials and strong frameworks to support everyday retail operations.",
  },
  {
    icon: Puzzle,
    title: "Custom Rack Solutions",
    text: "From shelf sizes to configurations, we manufacture display racks based on your store layout and business requirements.",
  },
  {
    icon: Layers3,
    title: "Smarter Space Utilisation",
    text: "Organise merchandise effectively and make better use of available retail space with practical shelving solutions.",
  },
  {
    icon: Store,
    title: "Layout and Installation Support",
    text: "Get assistance with rack planning and layout requirements. Free layout and installation services are available across Delhi NCR; confirm arrangements for other locations with our team.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 25,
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

export default function IndiaWhyChooseUs() {
  const reduceMotion = useReducedMotion();

  const animationProps = {
    initial: "hidden",
    whileInView: "visible",
    viewport: {
      once: true,
      amount: 0.15,
    },
  };

  return (
    <section className="relative overflow-hidden bg-[#F7F8FA] py-6 sm:py-12">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 top-20 h-80 w-80 rounded-full bg-[#F58220]/[0.06] blur-[100px]" />

      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">

        {/* Section Heading */}
 

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 xl:gap-16">

          {/* LEFT CONTENT */}
          <div className="min-w-0">

            <motion.div {...animationProps} variants={fadeUp}>
              <h2 className="inline-flex border-l-[3px] border-[#F58220] bg-[#FFF1E5] px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#102A43]">
                Why Choose Arya Insulation?
              </h2>
            </motion.div>

            <motion.h3
              {...animationProps}
              variants={fadeUp}
              className="mt-5 max-w-[750px] text-[28px] font-extrabold leading-[1.15] tracking-tight text-[#102A43] sm:text-[40px] xl:text-[48px]"
            >
              The Right Racks.{" "}
              <span className="text-[#F58220]">The Right Choice.</span>
            </motion.h3>

            <motion.p
              {...animationProps}
              variants={fadeUp}
              className="mt-4 max-w-[680px] text-[14px] md:leading-7 text-[#667487] sm:text-[15px]"
            >
              We create reliable display rack solutions that combine strength, functionality and modern design to help businesses build better retail spaces.
            </motion.p>

            {/* Problem / Solution Cards */}
            <motion.div
              variants={containerVariants}
              {...animationProps}
              className="mt-5 md:mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              {reasons.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    variants={fadeUp}
                    whileHover={reduceMotion ? {} : { y: -5 }}
                    className="group rounded-xl border border-[#E2E7ED] bg-white p-5 shadow-[0_3px_12px_rgba(15,27,45,0.035)] transition-colors duration-300 hover:border-[#F58220]/50"
                  >
                    <div className="flex h-[64px] w-[64px] items-center justify-center rounded-xl bg-[#FFF3E8] text-[#102A43] transition-colors duration-300 group-hover:bg-[#F58220] group-hover:text-white">
                      <Icon size={30} strokeWidth={1.8} />
                    </div>
                    <h4 className="mt-4 text-[17px] font-bold leading-[1.4] text-[#102A43]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-[13px] leading-[1.7] text-[#344256] sm:text-sm">
                      {item.text}
                    </p>
                  </motion.div>
                );
              })}
            </motion.div>

          </div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 45 }
            }
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative mx-auto w-full max-w-[600px] lg:ml-auto"
          >

            {/* Orange Decorative Circle */}
            <div className="absolute -right-4 -top-4 h-28 w-28 rounded-full bg-[#F58220]" />

            {/* Image Container */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E7ECF0] sm:h-[700px]">

              <Image
                src="/why3.webp"
                alt="Supermarket racks installed in a modern retail store"
                fill
                priority={false}
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              {/* Image Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F1B2D]/40 via-transparent to-transparent" />

            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
