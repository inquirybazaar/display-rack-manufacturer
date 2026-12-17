
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import InquiryPopup from "@/components/layout/InquiryPopup";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";
import { handleCallClick } from "@/libs/track";

const contactDetails = [
  {
    label: "Address",
    value: "Delhi NCR, India",
    icon: FaMapMarkerAlt,
  },
  {
    label: "Phone",
    value: "+91 85879 01795",
    href: "tel:+918587901795",
    icon: FaPhoneAlt,
  },
  {
    label: "Email",
    value: "aryaindustry36@gmail.com",
    href: "mailto:aryaindustry36@gmail.com",
    icon: FaEnvelope,
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function IndiaContactSection() {
  const [openPopup, setOpenPopup] = useState(false);

  return (
    <section className="relative isolate overflow-hidden bg-[#071a30] px-4 py-10 text-white sm:px-7 sm:py-12 lg:py-16">

      {/* BACKGROUND DESIGN */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -right-40 -top-64 h-[500px] w-[700px] rounded-full border-[35px] border-[#122a45]/70" />
        <div className="absolute -left-60 top-[-250px] h-[400px] w-[600px] rotate-[-35deg] rounded-full bg-[#19334e]/50 blur-[2px]" />
        <div className="absolute -bottom-80 -right-40 h-[550px] w-[650px] rounded-full border-[40px] border-[#19334e]/60" />
        <div className="absolute right-[-10%] top-0 h-[5px] w-[40%] rotate-[-12deg] rounded-full bg-[#ff6900]" />
        <div className="absolute bottom-[220px] left-[-5%] h-[48px] w-[45%] rotate-[7deg] rounded-[50%] bg-gradient-to-r from-[#ff6900] via-[#ff8500] to-transparent" />
        <div className="absolute bottom-[210px] left-0 h-[1px] w-[43%] bg-[#ff8b35]/70" />
      </div>

      <div className="mx-auto max-w-[1650px]">

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.05fr_1fr] lg:gap-12">

          {/* LEFT CONTENT */}

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.13 },
              },
            }}
            className="relative z-10 min-w-0"
          >

            <motion.h2
              variants={fadeUp}
              className="text-[28px] font-extrabold leading-[1.15] tracking-tight text-white sm:text-4xl md:text-5xl"
            >
              Ready to Upgrade Your{" "}
              <span className="text-[#ff760d]">Retail Space?</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 max-w-[700px] text-[15px] leading-[1.7] text-[#d6dfeb] sm:text-lg"
            >
              Looking for a reliable supermarket rack manufacturer in India? Arya Insulation offers supermarket display racks, gondola racks, grocery store shelving and customised retail storage solutions.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 max-w-[700px] text-[15px] leading-[1.7] text-[#d6dfeb] sm:text-lg"
            >
              Share your store dimensions, product categories and rack requirements with our team to explore a suitable solution for your business.
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8">
              <button
                type="button"
                onClick={() => setOpenPopup(true)}
                className="group flex min-h-[56px] w-full items-center justify-center gap-3 rounded-2xl bg-[#ff6900] px-6 py-4 text-sm font-extrabold text-white shadow-[0_10px_30px_rgba(255,105,0,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff7b19] sm:w-auto sm:text-base"
              >
                <span>Get Your Free Layout Consultation Today</span>
                <FaArrowRight className="shrink-0 transition-transform group-hover:translate-x-2" />
              </button>
            </motion.div>

            {/* CITY SVG DESIGN */}

            <div className="relative mt-10 hidden h-[115px] overflow-hidden lg:block">
              <svg
                viewBox="0 0 750 125"
                fill="none"
                className="absolute bottom-0 left-0 w-full"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g stroke="#45617e" strokeWidth="1.5" opacity=".8">
                  <path d="M0 115H750" />
                  <path d="M20 115V76H47V115 M25 76V63H42V76 M29 63V56H38V63" />
                  <path d="M55 115V48H82V115 M60 48V35H77V48 M64 35V25H73V35" />
                  <path d="M90 115V73H117V115 M96 73V59H111V73" />
                  <path d="M132 115V31H160V115 M138 31V20H154V31 M142 20V12H150V20" />
                  <path d="M175 115V64H204V115 M182 64V50H197V64" />
                  <path d="M225 115V12H290V115 M235 12V3H280V12 M240 29H275 M240 45H275 M240 62H275 M240 79H275" />
                  <path d="M305 115V70H333V115 M310 70V56H328V70" />
                  <path d="M348 115V43H380V115 M353 43V28H375V43 M358 28V20H370V28" />
                  <path d="M395 115V75H425V115 M402 75V60H418V75" />
                  <path d="M443 115V53H471V115 M448 53V40H466V53" />
                  <path d="M490 115V24H522V115 M497 24V12H515V24" />
                  <path d="M535 115V68H562V115 M541 68V54H556V68" />
                  <path d="M578 115V83H606V115 M585 83V70H599V83" />
                  <path d="M620 115V52H649V115 M626 52V40H643V52" />
                  <path d="M662 115V74H691V115 M668 74V62H685V74" />
                  <path d="M705 115V88H734V115" />
                  <path d="M228 115V64H286V115 M235 64V40H279V64 M240 40L257 15L275 40 M246 115V75H268V115 M257 75V115" />
                </g>
              </svg>
            </div>
          </motion.div>

          {/* RIGHT CONTACT CARD */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-w-0 rounded-[24px] bg-gradient-to-br from-white to-[#f0f1f7] p-4 text-[#102443] shadow-[0_25px_65px_rgba(0,0,0,0.2)] sm:rounded-[30px] sm:p-7 lg:p-8"
          >

            {/* COMPANY LOGO TEXT */}

            <div className="mb-6 flex items-center justify-center gap-3 sm:justify-start sm:gap-4">
              <div className="relative flex h-[50px] w-[65px] shrink-0 flex-col justify-center gap-1 sm:h-[55px] sm:w-[80px]">
                <div className="h-[11px] w-[50px] -skew-x-[35deg] rounded-sm bg-[#ff6900] sm:w-[60px]" />
                <div className="ml-2 h-[11px] w-[50px] -skew-x-[35deg] rounded-sm bg-[#ff6900] sm:w-[60px]" />
                <div className="ml-4 h-[11px] w-[42px] -skew-x-[35deg] rounded-sm bg-[#ff6900] sm:w-[48px]" />
              </div>

              <div className="min-w-0">
                <h3 className="text-[19px] font-black leading-tight tracking-tight sm:text-[30px]">
                  ARYA INSULATION
                </h3>

                <div className="mt-1 flex items-center gap-2">
                  <span className="h-[2px] flex-1 bg-[#ff6900]" />
                  <p className="whitespace-nowrap text-[9px] font-bold tracking-[2px] sm:text-[11px] sm:tracking-[4px]">
                    PRIVATE LIMITED
                  </p>
                  <span className="h-[2px] flex-1 bg-[#ff6900]" />
                </div>
              </div>
            </div>

            {/* CONTACT DETAILS */}

            <div className="divide-y divide-[#dce0e7]">
              {contactDetails.map((item) => {
                const Icon = item.icon;

                const value = item.href ? (
                  <a
                    href={item.href}
                    onClick={item.href.startsWith("tel:") ? () => handleCallClick({ source: "website" }) : undefined}
                    className="min-w-0 break-all text-[13px] font-medium leading-relaxed hover:text-[#ff6900] sm:text-base lg:text-lg"
                  >
                    {item.value}
                  </a>
                ) : (
                  <span className="min-w-0 break-words text-[13px] font-medium leading-relaxed sm:text-base lg:text-lg">
                    {item.value}
                  </span>
                );

                return (
                  <div
                    key={item.label}
                    className="grid grid-cols-[26px_65px_minmax(0,1fr)] items-center gap-2 py-4 sm:grid-cols-[48px_120px_minmax(0,1fr)] sm:gap-4 lg:grid-cols-[48px_165px_minmax(0,1fr)]"
                  >
                    <Icon className="text-lg text-[#ff6900] sm:text-[25px]" />

                    <span className="text-[13px] font-extrabold sm:text-base lg:text-lg">
                      {item.label}
                    </span>

                    {value}
                  </div>
                );
              })}
            </div>

            {/* GOOGLE MAP */}

            <div className="group relative mt-5 h-[190px] w-full overflow-hidden rounded-[16px] bg-[#e7edf0] sm:h-[205px] sm:rounded-[20px]">
              <iframe
                title="Arya Insulation Delhi NCR location map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.293860225974!2d76.99580619999999!3d28.6209536!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa2953928d61f249f%3A0xf99ffb53d8242306!2sArya%20Industry%E2%80%93%20Supermarket%20Rack%2C%20Slotted%20Angle%20Rack%20and%20Shopping%20Trolley%20Manufacturer%20in%20Delhi%20NCR!5e0!3m2!1sen!2sin!4v1796028810467!5m2!1sen!2sin"
                className="h-full w-full border-0 grayscale-[15%] transition-all duration-500 group-hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

             

            
            </div>

          </motion.div>
        </div>

      </div>

      {openPopup && (
        <InquiryPopup
          options={{ title: "Get Your Free Layout Consultation" }}
          onClose={() => setOpenPopup(false)}
        />
      )}
    </section>
  );
}
