"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";

const videos = [
    "hQfd0uZE5AY",
    "nzrPR66USZ4",
    "rwtP2lnHRVw",
    "Thu8pAkt4gg",
    "uLoB7KTVS3A",
    "DTc5RKwwxOI",
    "arBo9VtUVQg",
];

const thumbnail = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export default function IndiaShowcase() {
    const [active, setActive] = useState(0);
    const [playing, setPlaying] = useState(false);

    const play = (index) => {
        setActive(index);
        setPlaying(true);
    };

    return (
        <section id="showcase" className="relative overflow-hidden bg-[#081729] py-10 text-white sm:py-14 lg:py-16">
            <div className="pointer-events-none absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-secondary/10 blur-[130px]" />

            <div className="relative mx-auto grid max-w-[1500px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                >
                    <h2 className="font-heading text-[clamp(2rem,4.2vw,4.25rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-white">
                        See Our Racks <span className="text-secondary">in Action</span>
                    </h2>

                    <p className="mt-6 text-sm leading-7 text-white/80 sm:text-base">
                        Explore our rack showcase to see different supermarket shelving arrangements, grocery display solutions and retail rack installations.
                    </p>
                    <p className="mt-4 text-sm leading-7 text-white/80 sm:text-base">
                        From organised grocery aisles to modern supermarket layouts, our rack solutions are designed to support practical product placement and efficient use of retail space.
                    </p>

                    <button
                        type="button"
                        onClick={() => play(active)}
                        className="mt-8 inline-flex items-center gap-3 rounded-lg bg-secondary px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-primary"
                    >
                        Watch Our Rack Showcase
                        <ArrowUpRight size={19} />
                    </button>
                </motion.div>

                <div className="min-w-0">
                    <div className="relative mx-auto aspect-[9/16] w-full max-w-[330px] overflow-hidden rounded-[28px] border-[6px] border-white/10 bg-black shadow-2xl">
                        {playing ? (
                            <iframe
                                key={videos[active]}
                                src={`https://www.youtube.com/embed/${videos[active]}?autoplay=1&rel=0&playsinline=1`}
                                title={`Rack Showcase ${active + 1}`}
                                allow="autoplay; encrypted-media; picture-in-picture"
                                allowFullScreen
                                className="h-full w-full border-0"
                            />
                        ) : (
                            <button
                                type="button"
                                onClick={() => play(active)}
                                aria-label={`Play rack showcase video ${active + 1}`}
                                className="group h-full w-full"
                            >
                                <img src={thumbnail(videos[active])} alt="" className="h-full w-full object-cover" />
                                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-secondary transition-transform group-hover:scale-110">
                                    <Play size={26} fill="currentColor" />
                                </span>
                            </button>
                        )}
                    </div>

                    <div className="mt-5 flex justify-start gap-3 overflow-x-auto pb-2 sm:justify-center">
                        {videos.map((id, index) => (
                            <button
                                key={id}
                                type="button"
                                onClick={() => play(index)}
                                aria-label={`Play rack showcase video ${index + 1}`}
                                aria-current={active === index ? "true" : undefined}
                                className={`h-[72px] w-[52px] shrink-0 overflow-hidden rounded-lg border-2 transition-all ${active === index ? "border-secondary" : "border-white/15 opacity-60 hover:opacity-100"}`}
                            >
                                <img src={thumbnail(id)} alt="" loading="lazy" className="h-full w-full object-cover" />
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
