import React from "react";

export default function Technologies() {
  const tech = [
    { name: "Java", img: "https://cdn-icons-png.flaticon.com/512/226/226777.png" },
    { name: "JavaScript", img: "https://cdn-icons-png.flaticon.com/512/5968/5968292.png" },
    { name: "Vue", img: "https://cdn-icons-png.flaticon.com/512/5968/5968672.png" },
    { name: "Angular", img: "https://cdn-icons-png.flaticon.com/512/732/732212.png" },
    { name: "React", img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png" },
    { name: "PHP", img: "https://cdn-icons-png.flaticon.com/512/919/919830.png" },
    { name: "React Native", img: "https://cdn-icons-png.flaticon.com/512/1126/1126012.png" },
    { name: "CSS", img: "https://cdn-icons-png.flaticon.com/512/919/919826.png" },
    { name: "Node", img: "https://cdn-icons-png.flaticon.com/512/919/919825.png" },
    { name: "Swift", img: "https://cdn-icons-png.flaticon.com/512/5968/5968371.png" },
    { name: "HTML", img: "https://cdn-icons-png.flaticon.com/512/919/919827.png" },
    { name: "Kotlin", img: "https://cdn-icons-png.flaticon.com/512/5968/5968705.png" },
  ];

  return (
    <section id="works" className="relative overflow-hidden bg-slate-50 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.12),_transparent_42%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.08),_transparent_44%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <p className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Tech Stack
          </p>
          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            Technologies We Work With
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 md:text-lg">
            We use modern, battle-tested technologies to build secure and scalable digital products across platforms.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {tech.map((item, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_12px_28px_-24px_rgba(2,132,199,0.5)] transition duration-300 hover:-translate-y-1 hover:border-cyan-300 hover:shadow-[0_20px_40px_-26px_rgba(2,132,199,0.55)]"
            >
              <div className="flex flex-col items-center justify-center text-center">
                <div className="mb-3 rounded-xl bg-slate-50 p-3 transition group-hover:bg-cyan-50">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="h-11 w-11 object-contain"
                  />
                </div>
                <p className="text-sm font-semibold text-slate-700 transition group-hover:text-cyan-700">
                  {item.name}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
