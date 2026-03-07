import React from "react";
import { FaTruck, FaCogs, FaUsers, FaChartLine, FaStore } from "react-icons/fa";

const solutions = [
  {
    icon: <FaTruck size={35} />,
    title: "Logistics Solutions",
    desc: "Your Partner in Supply Chain Excellence: Experience seamless logistics with our comprehensive solutions.",
    color: "bg-cyan-100 text-cyan-700",
  },
  {
    icon: <FaCogs size={35} />,
    title: "ERP Solutions",
    desc: "Streamline your business with cutting-edge ERP solutions to simplify operations.",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: <FaUsers size={35} />,
    title: "HRMS",
    desc: "Elevate your HR with cutting-edge HRMS. Automate tasks and make data-driven decisions.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: <FaChartLine size={35} />,
    title: "CRM",
    desc: "Simplify customer management, boost productivity, and make data-driven decisions.",
    color: "bg-lime-100 text-lime-700",
  },
  {
    icon: <FaStore size={35} />,
    title: "Retail",
    desc: "Transform your retail business with digital solutions for sustainable growth.",
    color: "bg-sky-100 text-sky-700",
  },
];

export default function Solutions() {
  return (
    <section id="products" className="relative overflow-hidden bg-white py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.12),_transparent_44%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.08),_transparent_42%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Business Solutions
          </p>
          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            Your Vision, Our Expertise
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
            Powerful solution stacks designed to optimize workflows, improve decisions, and scale operations with confidence.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => (
            <article
              key={index}
              className="group rounded-3xl border border-slate-200 bg-slate-50/70 p-8 shadow-[0_16px_40px_-28px_rgba(2,132,199,0.45)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_24px_55px_-30px_rgba(2,132,199,0.55)]"
            >
              <div className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl ${solution.color} shadow-sm`}>
                {solution.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 transition group-hover:text-cyan-700">
                {solution.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 md:text-base">
                {solution.desc}
              </p>
              <div className="mt-6 h-1.5 w-14 rounded-full bg-slate-200 transition group-hover:w-20 group-hover:bg-cyan-500" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
