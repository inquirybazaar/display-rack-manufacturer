
"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    Plus,
    Minus,
} from "lucide-react";

gsap.registerPlugin(useGSAP, ScrollTrigger);



const faqs = [
    {
        "question": "Who is a supermarket rack manufacturer in Gurgaon?",
        "answer": "Arya Insulation is a supermarket rack manufacturer (along with grocery and gondola supermarket racks) providing customised solutions to businesses in Gurgaon and Gurugram."
    },
    {
        "question": "What supermarket rack options are available in Gurgaon?",
        "answer": "Double sided gondola, wall mounted supermarket, grocery, kirana, perforated and wire mesh supermarket racks along with specialised shelving solutions are available."
    },
    {
        "question": "Can supermarket racks be tailored to fit my Gurgaon business?",
        "answer": "Yes. Arya Insulation can tailor supermarket rack size and design to suit your premises, and the range of products you sell – to meet your business needs."
    },
    {
        "question": "Do you offer supermarket rack design and installation services in Gurgaon?",
        "answer": "Yes. Arya Insulation provides free supermarket rack design and installation services in Delhi NCR. Please get in touch with us to arrange design and installation for your business."
    },
    {
        "question": "Will your supermarket racks work for small grocery and mini mart stores?",
        "answer": "Yes. We can help design small sized supermarket racks for small grocery and mini mart stores (as well as larger supermarket stores)."
    },
    {
        "question": "Do you install supermarket racks in Gurgaon?",
        "answer": "Yes. Installation can be organised as part of your project discussion. Again, Arya Insulation offers design and installation services in Delhi NCR."
    },
    {
        "question": "How do I get a price quotation for supermarket racks in Gurgaon?",
        "answer": "Please Call or send a WhatsApp message on +91 8587901795, or email aryaindustry36@gmail.com to request a quotation."
    }
];

function FAQItem({ item, index, isOpen, onToggle }) {
    const contentRef = useRef(null);

    return (
        <div
            data-faq-item
            className={`group border-b transition-colors duration-300 ${isOpen
                ? "border-secondary/50"
                : "border-[#E2E8F0]"
                }`}
        >
            <button
                type="button"
                onClick={onToggle}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${index}`}
                id={`faq-question-${index}`}
                className="flex w-full items-center gap-4 py-4 text-left sm:gap-6 sm:py-7"
            >
                {/* Question number */}
                <span
                    className={`shrink-0 font-heading text-xs font-bold transition-colors duration-300 sm:text-sm ${isOpen ? "text-secondary" : "text-primary/35"
                        }`}
                >
                    {String(index + 1).padStart(2, "0")}
                </span>

                {/* Question */}
                <h3
                    className={`flex-1 font-heading text-[17px] font-bold leading-[1.45] tracking-[-0.025em] transition-colors duration-300 sm:text-[20px] lg:text-[22px] ${isOpen
                        ? "text-secondary"
                        : "text-primary group-hover:text-secondary"
                        }`}
                >
                    {item.question}
                </h3>

                {/* Plus / Minus icon */}
                <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 sm:h-11 sm:w-11 ${isOpen
                        ? "rotate-180 border-secondary bg-secondary text-white"
                        : "border-primary/15 bg-white text-primary group-hover:border-secondary group-hover:bg-secondary group-hover:text-white"
                        }`}
                >
                    {isOpen ? (
                        <Minus size={19} strokeWidth={1.8} />
                    ) : (
                        <Plus size={19} strokeWidth={1.8} />
                    )}
                </span>
            </button>

            {/* Animated answer */}
            <div
                id={`faq-answer-${index}`}
                role="region"
                aria-labelledby={`faq-question-${index}`}
                ref={contentRef}
                className="grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                    gridTemplateRows: isOpen ? "1fr" : "0fr",
                    opacity: isOpen ? 1 : 0,
                }}
            >
                <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[650px] pb-7 pl-8 text-sm md:leading-[1.9] text-muted sm:pl-11 sm:text-base">
                        {item.answer}
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function GurgaonFAQ() {
    const sectionRef = useRef(null);
    const [openIndex, setOpenIndex] = useState(0);

    useGSAP(
        () => {
            const root = sectionRef.current;
            if (!root) return;

            const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            if (reducedMotion) return;

            // Heading reveal
            gsap.from("[data-faq-heading]", {
                y: 55,
                autoAlpha: 0,
                duration: 1,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: root,
                    start: "top 80%",
                    once: true,
                },
            });

            // Accordion items reveal
            gsap.from("[data-faq-item]", {
                y: 35,
                autoAlpha: 0,
                duration: 0.75,
                stagger: 0.09,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: "[data-faq-list]",
                    start: "top 85%",
                    once: true,
                },
            });

            // Bottom CTA reveal
            gsap.from("[data-faq-cta]", {
                y: 35,
                autoAlpha: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: "[data-faq-cta]",
                    start: "top 90%",
                    once: true,
                },
            });
        },
        { scope: sectionRef }
    );

    return (
        <section
            ref={sectionRef}
            id="faq"
            className="relative bg-white py-6 sm:py-12 lg:py-15"
        >
            {/* Subtle background accents */}
            {/* <div className="pointer-events-none absolute -left-40 top-1/3 h-[450px] w-[450px] rounded-full bg-secondary/5 blur-[120px]" /> */}

            {/* <div className="pointer-events-none absolute -right-40 bottom-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-[120px]" /> */}

            <div className="relative mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
                <div className="grid items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
                    {/* LEFT SIDE */}
                    <div data-faq-heading className="lg:sticky lg:top-32">
                        <h2 className="max-w-[600px] font-heading text-[clamp(2.5rem,4.5vw,4.5rem)] font-extrabold leading-[1.07] tracking-[-0.055em] text-primary">
                            <span className="text-secondary">FAQs</span>
                        </h2>
                    </div>

                    {/* RIGHT SIDE: Accordion */}
                    <div data-faq-list className="border-t border-[#E2E8F0]">
                        {faqs.map((item, index) => (
                            <FAQItem
                                key={index}
                                item={item}
                                index={index}
                                isOpen={openIndex === index}
                                onToggle={() =>
                                    setOpenIndex((prev) =>
                                        prev === index ? -1 : index
                                    )
                                }
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
