
"use client";

import { motion } from "framer-motion";
import {
  FaShoppingCart,
  FaStore,
  FaShoppingBasket,
  FaBuilding,
  FaShoppingBag,
  FaPills,
  FaTools,
} from "react-icons/fa";

const industries = [
  {
    title: "Supermarkets",
    description: "Gondola racks, wall-mounted shelves and organised product displays for supermarket aisles.",
    icon: FaShoppingCart,
  },
  {
    title: "Retail Stores",
    description: "Practical shelving to organise merchandise and improve product visibility.",
    icon: FaStore,
  },
  {
    title: "Grocery Stores",
    description: "Grocery shelving for packaged food, daily essentials, grains, pulses and general merchandise.",
    icon: FaShoppingBasket,
  },
  {
    title: "Hypermarkets",
    description: "Shelving configurations for larger stores, organised product categories and efficient shopping aisles.",
    icon: FaBuilding,
  },
  {
    title: "Convenience Stores",
    description: "Compact rack systems for mini marts, neighbourhood grocery shops and convenience outlets.",
    icon: FaShoppingBag,
  },
  {
    title: "Pharmacies & Medical Stores",
    description: "Organised display shelving for medicines, healthcare products and personal care merchandise.",
    icon: FaPills,
  },
  {
    title: "Electronics & Hardware Stores",
    description: "Display and storage shelving for electronic accessories, tools and hardware products.",
    icon: FaTools,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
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

export default function GhaziabadIndustries() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-8 sm:px-8 sm:py-12">

      <div className="relative z-10 mx-auto max-w-[1700px]">

        {/* HEADER */}

        <div className="mb-8 md:mb-12">
          <h2 className="inline-flex rounded-full bg-[#fff0e6] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-[#102443] sm:text-sm">
            Industries We Serve
          </h2>
          <div className="mt-4 grid items-center gap-5 lg:grid-cols-2 lg:gap-12">
            <h3 className="text-3xl font-extrabold leading-[1.12] tracking-tight text-[#10213e] sm:text-4xl">
              Spaces We <span className="text-[#f56608]">Transform</span>
            </h3>
            <p className="border-l-[2px] border-[#142a49] pl-5 text-sm font-medium leading-[1.6] text-[#354967] sm:text-[17px]">
              Our supermarket rack and shelving solutions are suitable for different commercial environments in Ghaziabad.</p>
          </div>
        </div>

        {/* AREA CARDS */}

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="flex flex-wrap justify-center gap-5"
        >

          {industries.map((area) => {
            const Icon = area.icon;

            return (
              <motion.div
                key={area.title}
                variants={cardVariants}
                whileHover={{
                  y: -7,
                  transition: { duration: 0.3 },
                }}
                className="group relative flex w-full items-center md:w-[calc(50%-10px)] xl:w-[calc(33.333%-14px)] overflow-hidden rounded-[30px] border border-[#dce3ec] bg-white p-4 shadow-[0_5px_15px_rgba(20,40,70,0.025)] transition-shadow duration-300 hover:shadow-[0_15px_35px_rgba(20,40,70,0.10)]  sm:p-5"
              >

                {/* BOTTOM RIGHT ORANGE ACCENT */}

                <div
                  className="absolute -bottom-[2px] -right-[2px] h-[75px] w-[95px] rounded-tl-[100%] bg-gradient-to-br from-[#ffe8d5] to-[#ffcc9e] transition-all duration-500 group-hover:h-[100px] group-hover:w-[120px]"
                />

                {/* ICON BOX */}

                <div className="relative z-10 flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-[24px] bg-[#fff3eb] transition-all duration-300 group-hover:bg-[#ffeadc] sm:h-[72px] sm:w-[72px]">

                  <Icon
                    className="text-[45px] text-[#f66b08] transition-transform duration-500 group-hover:scale-110 sm:text-[35px]"
                  />

                </div>

                {/* VERTICAL DIVIDER */}

                <div className="relative z-10 mx-4 h-[110px] w-[2px] shrink-0 bg-[#b8b8b8] sm:mx-5" />

                {/* CONTENT */}

                <div className="relative z-10 min-w-0 flex-1">

                  <h4 className="text-[18px] font-extrabold leading-[1.25] tracking-tight text-[#10213e] sm:text-[20px]">
                    {area.title}
                  </h4>

                  <p className="mt-3 text-[16px] font-medium leading-[1.5] text-[#344967] sm:text-[15px]">
                    {area.description}
                  </p>

                  {/* SMALL ORANGE HOVER LINE */}

                  <div className="mt-3 h-[3px] w-0 rounded-full bg-[#ff6900] transition-all duration-500 group-hover:w-12" />

                </div>

              </motion.div>
            );
          })}

        </motion.div>

        {/* AREAS SERVED */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-10 max-w-[1100px] rounded-[24px] border border-dashed border-[#f5a46b] bg-[#fff8f2] px-6 py-5 text-center text-sm font-semibold leading-[1.7] text-[#10213e] sm:text-base"
        >
          We cater to rack requirements across Ghaziabad locations including Indirapuram, Vaishali, Vasundhara, Raj Nagar, Raj Nagar Extension, Kavi Nagar, Crossings Republik, Sahibabad, Kaushambi and Mohan Nagar.</motion.p>

      </div>

    </section>
  );
}
