import React from "react";

const aboutBlocks = [
  {
    id: "mission",
    label: "Our Mission",
    title: "Empowering Innovation, Transforming Business",
    description:
      "We are committed to driving digital transformation by delivering technology solutions that solve real business problems and unlock measurable growth.",
    image:
      "https://img.freepik.com/free-vector/data-analysis-concept-illustration_114360-890.jpg",
    reverse: false,
  },
  {
    id: "vision",
    label: "Our Vision",
    title: "Shaping the Future of Technology",
    description:
      "We envision a future where modern digital experiences empower teams, strengthen brands, and help businesses move faster with confidence.",
    image:
      "https://img.freepik.com/free-vector/digital-marketing-concept-illustration_114360-1474.jpg",
    reverse: true,
  },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-white py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.12),_transparent_45%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.08),_transparent_42%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
            About Zaarix
          </span>
          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            Mission & Vision that drive every product we create.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
            We combine strategy, design, and engineering to help brands launch
            scalable digital experiences with real impact.
          </p>
        </div>

        <div className="space-y-12">
          {aboutBlocks.map((block) => (
            <article
              key={block.id}
              className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-[0_16px_50px_-24px_rgba(2,132,199,0.35)] backdrop-blur-sm md:grid-cols-2 md:p-10"
            >
              <div className={block.reverse ? "md:order-2" : ""}>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700">
                  {block.label}
                </p>
                <h3 className="mt-3 text-2xl font-bold leading-tight text-slate-900 md:text-4xl">
                  {block.title}
                </h3>
                <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
                  {block.description}
                </p>
                <div className="mt-7 flex gap-3">
                  <span className="rounded-lg bg-cyan-50 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-cyan-700">
                    Strategy
                  </span>
                  <span className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold uppercase tracking-wider text-emerald-700">
                    Innovation
                  </span>
                </div>
              </div>

              <div className={`flex justify-center ${block.reverse ? "md:order-1" : ""}`}>
                <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-slate-50 p-3 shadow-lg">
                  <img
                    src={block.image}
                    alt={block.id}
                    className="w-full rounded-xl object-cover"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
