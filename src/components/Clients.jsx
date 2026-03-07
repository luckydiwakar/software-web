import React from "react";

export default function Clients() {
  const clients = [
    { name: "Britannia", logo: "https://cdn.worldvectorlogo.com/logos/britannia-industries-logo.svg" },
    { name: "PayPal", logo: "https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" },
    { name: "WordPress", logo: "https://cdn-icons-png.flaticon.com/512/196/196566.png" },
    { name: "React", logo: "https://cdn.worldvectorlogo.com/logos/react-2.svg" },
    { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
    { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
    { name: "Figma", logo: "https://cdn-icons-png.flaticon.com/512/5968/5968870.png" },
    { name: "Netflix", logo: "https://cdn.worldvectorlogo.com/logos/netflix-3.svg" },
    { name: "Slack", logo: "https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg" },
    { name: "Airbnb", logo: "https://cdn.worldvectorlogo.com/logos/airbnb.svg" },
    { name: "Spotify", logo: "https://cdn.worldvectorlogo.com/logos/spotify-2.svg" },
    { name: "Uber", logo: "https://cdn.worldvectorlogo.com/logos/uber.svg" },
  ];

  return (
    <section className="relative overflow-hidden bg-white py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.11),_transparent_44%),radial-gradient(circle_at_bottom_right,_rgba(16,185,129,0.08),_transparent_42%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="inline-flex items-center rounded-full border border-cyan-200 bg-cyan-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
            Trusted By Brands
          </p>
          <h2 className="mt-5 text-3xl font-bold text-slate-900 md:text-5xl">
            Companies that trust our work
          </h2>
          <p className="mt-5 text-base leading-relaxed text-slate-600 md:text-lg">
            We collaborate with startups and established businesses to deliver reliable digital solutions.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {clients.map((client, index) => (
            <article
              key={index}
              className="group flex items-center justify-center rounded-2xl border border-slate-200 bg-slate-50/70 p-5 shadow-[0_12px_28px_-24px_rgba(2,132,199,0.5)] transition duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_20px_40px_-26px_rgba(2,132,199,0.55)]"
            >
              <img
                src={client.logo}
                alt={client.name}
                className="h-10 w-full object-contain opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
