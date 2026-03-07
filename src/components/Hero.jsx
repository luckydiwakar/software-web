import React from "react";
import heroImg from "../assets/home_img-05.png";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-slate-50 pt-32 pb-20">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,_rgba(34,211,238,0.16),_transparent_42%),radial-gradient(circle_at_bottom_left,_rgba(16,185,129,0.12),_transparent_48%)]" />
      <div className="absolute left-1/2 top-20 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-cyan-300/30 blur-3xl" />
      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 md:px-10 lg:grid-cols-2">
        <div className="text-center lg:text-left">
          <span className="inline-flex items-center rounded-full border border-cyan-300/70 bg-cyan-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-800">
            Welcome to Zaarix
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight text-slate-900 sm:text-5xl lg:text-6xl">
           Building Reliable Software Delivering Real Results.
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 lg:mx-0 lg:text-lg">
            From strategy to launch, we design and engineer web experiences that look sharp, load fast, and convert better.
          </p>
          <div className="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start">
            <a
              href="#contact"
              className="w-full rounded-xl bg-cyan-500 px-7 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-cyan-600 sm:w-auto"
            >
              Start Your Project
            </a>
            <a
              href="#services"
              className="w-full rounded-xl border border-slate-300 px-7 py-3 text-sm font-semibold text-slate-700 transition hover:border-cyan-400 hover:text-cyan-700 sm:w-auto"
            >
              Explore Services
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-3 text-left">
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4 backdrop-blur-sm">
              <p className="text-2xl font-bold text-slate-900">120+</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">Projects</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4 backdrop-blur-sm">
              <p className="text-2xl font-bold text-slate-900">40+</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">Clients</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white/80 p-4 backdrop-blur-sm">
              <p className="text-2xl font-bold text-slate-900">98%</p>
              <p className="mt-1 text-xs uppercase tracking-widest text-slate-500">Satisfaction</p>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-cyan-300/40 blur-2xl" />
          <div className="relative rounded-[2rem] border border-slate-200 bg-white/90 p-4 shadow-2xl backdrop-blur-sm">
            <img
              src={heroImg}
              alt="Zaarix digital team collaboration"
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
            <div className="absolute bottom-8 left-8 right-8 rounded-2xl border border-cyan-200 bg-white/90 px-5 py-4 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.16em] text-cyan-700">Trusted Partner</p>
              <p className="mt-2 text-sm font-medium text-slate-700">
                Helping startups and enterprises launch impactful digital products faster.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}



