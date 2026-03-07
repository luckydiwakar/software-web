import React from "react";
import { FaMobileAlt, FaLaptopCode, FaShoppingCart, FaDesktop, FaCogs, FaBullhorn } from "react-icons/fa";

const services = [
  {
    icon: <FaMobileAlt size={28} />,
    title: "Mobile App Development",
    desc: "We create scalable, intuitive, hassle-free, dynamic apps tailored to your needs.",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    icon: <FaLaptopCode size={28} />,
    title: "Website Development",
    desc: "We design responsive, high-performance websites with creativity and innovation.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: <FaShoppingCart size={28} />,
    title: "Shopify / Ecommerce Solution",
    desc: "Robust e-commerce platforms that enhance customer experience and drive sales.",
    color: "bg-lime-100 text-lime-700",
  },
  {
    icon: <FaDesktop size={28} />,
    title: "Desktop App Development",
    desc: "Tailored desktop solutions designed to streamline operations and drive efficiency.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    icon: <FaCogs size={28} />,
    title: "Custom Enterprise Solutions",
    desc: "Reliable enterprise solutions tailored to your business needs and growth.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: <FaBullhorn size={28} />,
    title: "Digital Marketing",
    desc: "Data-driven digital marketing strategies to maximize reach and engagement.",
    color: "bg-rose-100 text-rose-700",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.14),_transparent_42%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.08),_transparent_44%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <p className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Our Services
          </p>
          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            From Startups to Enterprises
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            End-to-end digital solutions crafted to help your business launch faster, scale smarter, and stand out online.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-[0_16px_40px_-28px_rgba(2,132,199,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_-30px_rgba(2,132,199,0.55)]"
            >
              <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${service.color} shadow-sm`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 transition group-hover:text-cyan-700">{service.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">{service.desc}</p>
              <div className="mt-6 h-1.5 w-14 rounded-full bg-slate-200 transition group-hover:w-20 group-hover:bg-cyan-500" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
