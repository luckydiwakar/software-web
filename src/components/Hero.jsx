import React from "react";

export default function Hero() {
  return (
    <section className="w-full min-h-screen flex items-center justify-between px-10 bg-gray-50">

      {/* Left Side */}
      <div className="max-w-xl">
        <span className="text-sm font-semibold text-blue-600 tracking-widest">
          WELCOME
        </span>

        <h1 className="text-5xl font-bold text-gray-900 mt-4 leading-tight">
          Digital Products <br />
          for Your Ideas
        </h1>

        <p className="text-gray-600 mt-6 text-lg">
          Ensuring the best return on investment for your bespoke SEO campaign requirement.
        </p>

        <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition">
          CONTACT TODAY
        </button>
      </div>

      {/* Right Side */}
      <div className="flex justify-center items-center">
        <div className="w-96 h-96 overflow-hidden rounded-full shadow-lg">
          <img
            src="/team.jpg"
            alt="team"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

    </section>
  );
}