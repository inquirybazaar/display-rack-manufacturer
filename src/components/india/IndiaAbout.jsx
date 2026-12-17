"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function IndiaAbout() {
    return (
        <section id="about" className="relative overflow-hidden bg-[#F7F9FB] py-10 sm:py-14 lg:py-20">
            <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
                <div className="grid items-end gap-6 border-b border-border pb-8 lg:grid-cols-2 lg:gap-16">
                    <div>
                        <h2 className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-secondary">
                            <span className="h-[2px] w-10 bg-secondary" />
                            About Arya Insulation
                        </h2>
                        <h3 className="font-heading text-[clamp(2rem,4.2vw,4.25rem)] font-extrabold leading-[1.08] tracking-[-0.045em] text-primary">
                            Building Better <span className="text-secondary">Retail Spaces</span>
                        </h3>
                    </div>

                    <p className="text-base leading-8 text-foreground sm:text-lg">
                        Arya Insulation specialises in manufacturing supermarket display racks, retail shelving and customised storage solutions that combine strength, functionality and modern design.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.8 }}
                    className="relative mt-8"
                >
                    <div className="relative h-[280px] overflow-hidden rounded-[28px] sm:h-[420px] lg:h-[520px]">
                        <Image
                            src="/3.webp"
                            alt="Retail shelving and storage racks"
                            fill
                            sizes="(max-width: 1500px) 100vw, 1400px"
                            className="object-cover"
                        />
                    </div>

                    <div className="relative mx-3 -mt-14 rounded-[24px] bg-primary p-6 text-white shadow-xl sm:mx-8 sm:p-8 lg:ml-auto lg:mr-10 lg:-mt-52 lg:max-w-[620px]">
                        <p className="text-sm leading-7 text-white/85 sm:text-base">
                            We understand that an effective supermarket layout needs more than shelves. It needs organised product sections, accessible merchandise, practical aisle arrangements and suitable storage configurations.
                        </p>
                        <p className="mt-4 border-t border-white/20 pt-4 text-sm leading-7 text-white/85 sm:text-base">
                            Our solutions help supermarkets, grocery stores, retail outlets, departmental stores and commercial facilities make better use of their available space.
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
