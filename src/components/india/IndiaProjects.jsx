
"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";
import InquiryPopup from "@/components/layout/InquiryPopup";

const projects = [
    {
        "id": 1,
        "name": "Modern Supermarket Setup",
        "location": "Delhi, India",
        "description": "A supermarket shelving layout featuring double-sided gondola racks, wall-mounted displays and organised customer aisles.",
        "solution": "Gondola & Wall Racks",
        "image": "/2.webp",
        "bg": "bg-[#efffe6]"
    },
    {
        "id": 2,
        "name": "Premium Retail Store",
        "location": "Noida, India",
        "description": "A modern retail display arrangement designed to improve product visibility, store organisation and everyday merchandising.",
        "solution": "Retail Display Racks",
        "image": "/4.webp",
        "bg": "bg-[#fff0e5]"
    },
    {
        "id": 3,
        "name": "Organised Grocery Space",
        "location": "Gurugram, India",
        "description": "A practical grocery shelving solution with adjustable metal shelves and efficient product display arrangements.",
        "solution": "Grocery Display Racks",
        "image": "/1.webp",
        "bg": "bg-[#eaf7ff]"
    },
    {
        "id": 4,
        "name": "Smart Storage Solutions",
        "location": "Faridabad, India",
        "description": "A functional storage and display system developed to support commercial operations and effective use of available space.",
        "solution": "Storage & Display Racks",
        "image": "/3.webp",
        "bg": "bg-[#f5efff]"
    }
];

const container = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const cardAnimation = {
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

export default function IndiaProjects() {
  const [openPopup, setOpenPopup] = useState(false);

  return (
    <section className="relative w-full overflow-hidden bg-white px-4 py-6 sm:px-7 sm:py-12">

      <div className="mx-auto max-w-[1800px]">

        {/* HEADER */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-8 lg:mb-12"
        >
          <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-[#102443] sm:text-4xl">
            Retail Spaces <span className="text-[#f36b0b]">We&apos;ve Transformed</span>
          </h2>
          <p className="mt-3 text-base font-medium text-[#53647b]">
            Explore retail environments enhanced with practical shelving, strong display racks and thoughtfully planned store layouts.
          </p>
          <h3 className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#f36b0b]">
            Featured Projects
          </h3>
        </motion.div>

        {/* PROJECT CARDS */}

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >

          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardAnimation}
              whileHover={{
                y: -8,
                transition: { duration: 0.3 },
              }}
              className={`group flex min-w-0 flex-col rounded-[28px] ${project.bg}`}
            >

              {/* PROJECT IMAGE */}

              <div className="relative h-[220px] w-full overflow-hidden rounded-[22px] bg-white sm:h-[235px]">

                <Image
                  src={project.image}
                  alt={`${project.name}, ${project.location}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-4 py-2 text-sm font-extrabold text-[#102443] shadow-sm">
                  {String(project.id).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-1 flex-col px-4 py-4">
                <h4 className="text-xl font-extrabold leading-tight tracking-tight text-[#102443]">
                  {project.name}
                </h4>

                <div className="my-3 flex items-center gap-2 text-[#102443]">
                  <FaMapMarkerAlt className="shrink-0 text-[#f36b0b]" />
                  <span className="font-semibold">{project.location}</span>
                </div>

                <p className="text-sm leading-relaxed text-[#465970]">
                  {project.description}
                </p>

                <p className="mt-auto pt-4 text-sm font-extrabold text-[#102443]">
                  Rack Solution:{" "}
                  <span className="text-[#f36b0b]">{project.solution}</span>
                </p>
              </div>
            </motion.div>
          ))}

        </motion.div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setOpenPopup(true)}
            className="group inline-flex items-center gap-4 rounded-full border-[1.5px] border-[#ff6900] px-8 py-4 text-base font-extrabold text-[#102443] transition-all duration-300 hover:bg-[#ff6900] hover:text-white"
          >
            Discuss Your Project
            <FaArrowRight />
          </button>
        </div>
      </div>

      {openPopup && <InquiryPopup onClose={() => setOpenPopup(false)} />}
    </section>
  );
}
