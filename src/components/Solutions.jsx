import React from "react";
import { FaTruck, FaCogs, FaUsers, FaChartLine, FaStore } from "react-icons/fa";

const services = [
  {
    icon: <FaTruck size={35} />,
    title: "Logistics Solutions",
    desc: "Your Partner in Supply Chain Excellence: Experience seamless logistics with our comprehensive solutions.",
    color: "bg-teal-100 text-teal-500"
  },
  {
    icon: <FaCogs size={35} />,
    title: "ERP Solutions",
    desc: "Streamline your business with cutting-edge ERP solutions to simplify operations.",
    color: "bg-orange-100 text-orange-500"
  },
  {
    icon: <FaUsers size={35} />,
    title: "HRMS",
    desc: "Elevate your HR with cutting-edge HRMS. Automate tasks and make data-driven decisions.",
    color: "bg-green-100 text-green-500"
  },
  {
    icon: <FaChartLine size={35} />,
    title: "CRM",
    desc: "Simplify customer management, boost productivity, and make data-driven decisions.",
    color: "bg-yellow-100 text-yellow-500"
  },
  {
    icon: <FaStore size={35} />,
    title: "Retail",
    desc: "Transform your retail business with digital solutions for sustainable growth.",
    color: "bg-purple-100 text-purple-500"
  }
];

export default function Solutions() {
  return (
    <section id="products" className="py-20 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-center text-3xl font-bold mb-12">
          Your Vision, Our Expertise
        </h2>

        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8">

          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow hover:shadow-xl transition"
            >

              <div className={`w-14 h-14 flex items-center justify-center rounded-full mb-4 ${service.color}`}>
                {service.icon}
              </div>

              <h3 className="text-lg font-semibold mb-3">
                {service.title}
              </h3>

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