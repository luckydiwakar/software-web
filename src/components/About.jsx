import React from "react";
export default function About() {
  return (
    <section id="about" className="bg-white py-20">
<div className="text-center mb-16">
          <p className="text-green-500 font-semibold uppercase tracking-widest">
            Our Services
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Mission & Vision
          </h2>
        </div>

      <div className="max-w-7xl mx-auto px-6 space-y-20">

        {/* Mission */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div>
            <p className="text-green-500 font-semibold uppercase tracking-widest">
              Our Mission
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              Empowering Innovation, Transforming Business
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed">
              We are committed to driving digital transformation by providing
              cutting-edge technology solutions. Our mission is to empower
              businesses and individuals to realize their full potential
              through innovative digital products.
            </p>

            <button className="mt-6 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition">
              Our Services
            </button>
          </div>

          <div className="flex justify-center">
           <img
  src="https://img.freepik.com/free-vector/data-analysis-concept-illustration_114360-890.jpg"
  alt="mission"
  className="w-full max-w-md"
/>
          </div>

        </div>

        {/* Vision */}
        <div className="grid md:grid-cols-2 gap-10 items-center">

          <div className="flex justify-center order-2 md:order-1">
            <img
          src="https://img.freepik.com/free-vector/digital-marketing-concept-illustration_114360-1474.jpg"
              alt="vision"
              className="w-full max-w-md"
            />
          </div>

          <div className="order-1 md:order-2">
            <p className="text-green-500 font-semibold uppercase tracking-widest">
              Our Vision
            </p>

            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-3">
              Shaping the Future of Technology
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed">
              At TechConfer Technologies, we envision a future where technology
              empowers businesses and individuals to reach their full
              potential. We strive to be at the forefront of innovation and
              deliver cutting-edge solutions that drive growth and success.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}