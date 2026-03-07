import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.14),_transparent_42%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.1),_transparent_44%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Contact Us
          </p>
          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            Let's Work Together
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
            Tell us about your goals. We will get back with a practical roadmap and next steps for your project.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_16px_40px_-28px_rgba(2,132,199,0.5)] md:p-10">
            <h3 className="text-2xl font-semibold text-slate-900">
              Get in Touch
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 md:text-base">
              We are available for new projects, product consultations, and long-term development partnerships.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="rounded-xl bg-emerald-100 p-3 text-emerald-700">
                  <FaMapMarkerAlt size={16} />
                </div>
                <p className="text-sm leading-relaxed text-slate-700 md:text-base">
                  1st Floor, 10/43, Anurag Nagar, Balkeshwar, Kamla Nagar, Agra - 282005
                </p>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="rounded-xl bg-cyan-100 p-3 text-cyan-700">
                  <FaPhoneAlt size={16} />
                </div>
                <p className="text-sm leading-relaxed text-slate-700 md:text-base">
                  +91 87554 66995
                </p>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="rounded-xl bg-amber-100 p-3 text-amber-700">
                  <FaEnvelope size={16} />
                </div>
                <p className="text-sm leading-relaxed text-slate-700 md:text-base">
                  contact@zaarix.com
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_16px_40px_-28px_rgba(2,132,199,0.5)] md:p-10">
            <form className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-400 focus:bg-white focus:ring-2 focus:ring-cyan-100"
              ></textarea>

              <button
                type="submit"
                className="w-full rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-cyan-600 md:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
