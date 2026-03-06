import React from "react";
import { FaMobileAlt, FaLaptopCode, FaShoppingCart, FaDesktop, FaCogs, FaBullhorn } from "react-icons/fa";


const services = [
  {
    icon: <FaMobileAlt size={28} />,
    title: "Mobile App Development",
    desc: "We create scalable, intuitive, hassle-free, dynamic apps tailored to your needs.",
    color: "bg-blue-100 text-blue-500"
  },
  {
    icon: <FaLaptopCode size={28} />,
    title: "Website Development",
    desc: "We design responsive, high-performance websites with creativity and innovation.",
    color: "bg-orange-100 text-orange-500"
  },
  {
    icon: <FaShoppingCart size={28} />,
    title: "Shopify / Ecommerce Solution",
    desc: "Robust e-commerce platforms that enhance customer experience and drive sales.",
    color: "bg-yellow-100 text-yellow-500"
  },
  {
    icon: <FaDesktop size={28} />,
    title: "Desktop App Development",
    desc: "Tailored desktop solutions designed to streamline operations and drive efficiency.",
    color: "bg-teal-100 text-teal-500"
  },
  {
    icon: <FaCogs size={28} />,
    title: "Custom Enterprise Solutions",
    desc: "Reliable enterprise solutions tailored to your business needs and growth.",
    color: "bg-purple-100 text-purple-500"
  },
  {
    icon: <FaBullhorn size={28} />,
    title: "Digital Marketing",
    desc: "Data-driven digital marketing strategies to maximize reach and engagement.",
    color: "bg-red-100 text-red-500"
  }
];

export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-green-500 font-semibold uppercase tracking-widest">
            Our Services
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            From Startups to Enterprises
          </h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition duration-300"
            >

              {/* Icon */}
              <div className={`w-12 h-12 flex items-center justify-center rounded-full mb-5 ${service.color}`}>
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed">
                {service.desc}
              </p>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}