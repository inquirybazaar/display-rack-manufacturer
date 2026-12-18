
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import categories from "@/utils/data";
import InquiryPopup from "@/components/layout/InquiryPopup";
import { handleWhatsappClick } from "@/libs/track";
import {
  Store,
  MessageCircle,
  ArrowRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "918587901795";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  area: "",
  size: "",
  storeType: "",
};

export default function GhaziabadHero() {
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionStatus, setSubmissionStatus] = useState({
    type: "",
    message: "",
  });
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const [openPopup, setOpenPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
    setSubmissionStatus({ type: "", message: "" });
    setWhatsappUrl("");
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const submittedForm = {
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      area: form.area.trim(),
      size: form.size.trim(),
    };

    setIsSubmitting(true);
    setSubmissionStatus({
      type: "info",
      message: "Submitting your enquiry...",
    });
    setWhatsappUrl("");

    try {
      const payload = {
        platform: `${window.location.hostname}${window.location.pathname}`,
        supplierToken: "6a29506d0dd27bd1398dd5f8",
        platformEmail: "aryaindustry36@gmail.com",
        name: submittedForm.name,
        phone: submittedForm.phone,
        email: submittedForm.email || "NA",
        place: submittedForm.area,
        product: submittedForm.storeType,
        message: `Store Size: ${submittedForm.size || "Not specified"
          } sq ft`,
      };

      const { data } = await axios.post(
        "https://brandbnalo.com/api/form/add",
        payload,
        { timeout: 15000 }
      );

      if (!data?.success) {
        throw new Error(
          typeof data?.message === "string"
            ? data.message
            : "Unable to submit your enquiry."
        );
      }

      const whatsappMessage = `Hello Arya Insulation Private Limited,

I want a supermarket rack quotation for my store.

Name: ${submittedForm.name}
Email: ${submittedForm.email || "Not provided"}
Mobile: ${submittedForm.phone}
City / Area: ${submittedForm.area}
Store Size: ${submittedForm.size || "Not specified"} sq ft
Store Type: ${submittedForm.storeType}

Please share details for a free layout consultation.`;

      const messageUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        whatsappMessage
      )}`;

      setWhatsappUrl(messageUrl);

      setSubmissionStatus({
        type: "success",
        message:
          "Your enquiry has been submitted successfully! Click below to share your details on WhatsApp.",
      });

      setForm(initialForm);

    } catch (error) {
      console.error("Enquiry submission error:", error);

      const responseMessage = error.response?.data?.message;

      setSubmissionStatus({
        type: "error",
        message:
          (typeof responseMessage === "string" && responseMessage) ||
          error.message ||
          "Unable to submit your enquiry. Please try again.",
      });

    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <section
      className="relative isolate min-h-[780px] overflow-hidden bg-[#071D2D] text-white lg:min-h-[850px]"
    >
      {/* BACKGROUND IMAGE */}

      <div
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: "url('/1.webp')",
        }}
      />

      {/* DARK OVERLAY */}

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#061B2B] via-[#071D2B]/95 via-40% to-[#071D2B]/20" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071D2B]/40 via-transparent to-black/10" />

      {/* ORANGE LIGHT EFFECT */}

      <div className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-[450px] w-[450px] rounded-full bg-[#F58220]/10 blur-[130px]" />

      <div className="relative mx-auto grid min-h-[780px] max-w-[1800px] grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 lg:min-h-[850px] lg:grid-cols-[1.2fr_0.9fr] lg:gap-10 lg:px-12 lg:py-14">

        {/* LEFT CONTENT */}

        <div className="relative z-10 max-w-[850px]">

          <motion.h1
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-[780px] text-4xl font-extrabold leading-[1.08] tracking-[-2px] sm:text-5xl lg:text-6xl"
          >
            Supermarket Rack Manufacturer in{" "}
            <span className="text-[#FF8700]">Ghaziabad</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="mt-6 text-xl font-bold text-white sm:text-2xl">
              Practical Supermarket Shelving for Better Store Organisation.
            </p>
            <p className="mt-5 max-w-[670px] text-sm leading-[1.75] text-white/85 sm:text-base">
              Arya Insulation manufactures supermarket racks and customised retail shelving solutions for businesses in Ghaziabad. Our product range includes supermarket display racks, gondola racks, grocery shelving and wall-mounted rack systems for supermarkets, departmental stores, kirana shops and convenience stores.</p>
            <p className="mt-4 max-w-[670px] text-sm leading-[1.75] text-white/85 sm:text-base">
              Whether you are planning a new supermarket or improving an existing grocery outlet, we help you explore rack configurations that suit your store dimensions, product range and merchandising requirements.</p>
 

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#racks"
                className="inline-flex items-center justify-center gap-3 rounded-[15px] bg-gradient-to-r from-[#FF6500] to-[#FF7900] px-7 py-4 text-sm font-extrabold text-white shadow-lg transition-transform hover:-translate-y-1"
              >
                Explore Our Racks <ArrowRight size={20} />
              </a>
              <button
                type="button"
                onClick={() => setOpenPopup(true)}
                className="inline-flex items-center justify-center gap-3 rounded-[15px] border-2 border-white/80 bg-white/10 px-7 py-4 text-sm font-extrabold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#071D2D]"
              >
                Get Free Layout Consultation
              </button>
            </div>
          </motion.div>
        </div>

        {/* RIGHT ENQUIRY FORM */}

        <motion.div
          initial={{ opacity: 0, x: 60, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 0.9,
            delay: 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative sm:block hidden z-20 mx-auto w-full max-w-[620px] overflow-hidden rounded-[27px] border-2 border-white/90 bg-white shadow-[0_30px_90px_rgba(0,0,0,0.3)] lg:ml-auto"
        >

          {/* FORM HEADER */}

          <div className="relative overflow-hidden bg-[#08243A] px-6 py-4 sm:px-8 sm:py-7">

            {/* Orange corner */}

            <div className="absolute -right-12 -top-20 h-44 w-44 rounded-full border-[28px] border-[#FF7900]" />

            <div className="relative z-10 flex items-center gap-4">
              <Store
                size={57}
                strokeWidth={2.2}
                className="shrink-0 text-[#FF7900]"
              />

              <h2 className="text-2xl font-extrabold leading-tight tracking-tight sm:text-[30px]">
                Get Free Layout Consultation
              </h2>
            </div>
          </div>

          {/* FORM BODY */}

          <form
            onSubmit={handleSubmit}
            className="space-y-3 md:space-y-4 p-5 sm:space-y-5 sm:px-8 sm:py-7"
          >

            {/* NAME */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="hero-name"
                  className="mb-2 block text-sm font-bold text-[#10213E]"
                >
                  Name <span className="text-red-500">*</span>
                </label>

                <input
                  id="hero-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                  className="h-[47px] w-full rounded-[13px] border border-[#CBD5E1] bg-white px-4 text-sm text-[#10213E] outline-none transition-all placeholder:text-gray-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/15"
                />
              </div>

              {/* EMAIL */}

              <div>
                <label
                  htmlFor="hero-email"
                  className="mb-2 block text-sm font-bold text-[#10213E]"
                >
                  Email address
                </label>

                <input
                  id="hero-email"
                  name="email"
                  type="email"
                  placeholder="Your email address"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  className="h-[47px] w-full rounded-[13px] border border-[#CBD5E1] bg-white px-4 text-sm text-[#10213E] outline-none transition-all placeholder:text-gray-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/15"
                />
              </div>
            </div>

            {/* MOBILE */}

            <div>
              <label
                htmlFor="hero-phone"
                className="mb-2 block text-sm font-bold text-[#10213E]"
              >
                Mobile / WhatsApp number{" "}
                <span className="text-red-500">*</span>
              </label>

              <input
                id="hero-phone"
                name="phone"
                type="tel"
                placeholder="Enter number"
                value={form.phone}
                onChange={handleChange}
                required
                pattern="[0-9+\-\s]{10,15}"
                autoComplete="tel"
                className="h-[47px] w-full rounded-[13px] border border-[#CBD5E1] bg-white px-4 text-sm text-[#10213E] outline-none transition-all placeholder:text-gray-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/15"
              />
            </div>

            {/* AREA + SIZE */}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div>
                <label
                  htmlFor="hero-area"
                  className="mb-2 block text-sm font-bold text-[#10213E]"
                >
                  City / area{" "}
                  <span className="text-red-500">*</span>
                </label>

                <input
                  id="hero-area"
                  name="area"
                  type="text"
                  placeholder="e.g. Noida"
                  value={form.area}
                  onChange={handleChange}
                  required
                  className="h-[47px] w-full rounded-[13px] border border-[#CBD5E1] bg-white px-4 text-sm text-[#10213E] outline-none transition-all placeholder:text-gray-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/15"
                />
              </div>

              <div>
                <label
                  htmlFor="hero-size"
                  className="mb-2 block text-sm font-bold text-[#10213E]"
                >
                  Store size (sq ft)
                </label>

                <input
                  id="hero-size"
                  name="size"
                  type="number"
                  min="1"
                  placeholder="e.g. 500"
                  value={form.size}
                  onChange={handleChange}
                  className="h-[47px] w-full rounded-[13px] border border-[#CBD5E1] bg-white px-4 text-sm text-[#10213E] outline-none transition-all placeholder:text-gray-500 focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/15"
                />
              </div>

            </div>

            {/* STORE TYPE */}

            <div>
              <label
                htmlFor="hero-store-type"
                className="mb-2 block text-sm font-bold text-[#10213E]"
              >
                Type of store{" "}
                <span className="text-red-500">*</span>
              </label>

              <select
                id="hero-store-type"
                name="storeType"
                value={form.storeType}
                onChange={handleChange}
                required
                className="h-[48px] w-full rounded-[13px] border border-[#CBD5E1] bg-white px-4 text-sm text-[#10213E] outline-none transition-all focus:border-[#FF7900] focus:ring-2 focus:ring-[#FF7900]/15"
              >
                <option value="" disabled>Select a store category</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* SUBMIT BUTTON */}


            <button
              type="submit"
              disabled={isSubmitting}
              className="group flex w-full items-center justify-center gap-3 rounded-[15px] bg-gradient-to-r from-[#FF6500] to-[#FF7900] px-4 py-3 text-center text-sm font-extrabold text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 sm:text-xl"
            >
              <MessageCircle size={25} />

              {isSubmitting
                ? "Submitting Your Enquiry..."
                : "Get Free Layout Consultation"}

              {!isSubmitting && <ArrowRight size={24} />}
            </button>


            {submissionStatus.message && (
              <p
                role="status"
                aria-live="polite"
                className={`text-center text-sm font-semibold ${submissionStatus.type === "error"
                    ? "text-red-600"
                    : submissionStatus.type === "success"
                      ? "text-green-700"
                      : "text-[#10213E]"
                  }`}
              >
                {submissionStatus.message}{" "}
                {whatsappUrl && !isSubmitting && (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => handleWhatsappClick({ source: "Ghaziabad Hero Form WhatsApp" })}
                    className="underline"
                  >
                    Open WhatsApp
                  </a>
                )}
              </p>
            )}

          </form>
        </motion.div>

      </div>

      {openPopup && (
        <InquiryPopup
          options={{ title: "Get Free Layout Consultation" }}
          onClose={() => setOpenPopup(false)}
        />
      )}
    </section>
  );
}
