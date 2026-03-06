import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="bg-gray-50 py-20">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-green-500 font-semibold uppercase tracking-widest">
            Contact Us
          </p>

          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
            Let's Work Together
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="bg-white p-10 rounded-xl shadow">

            <h3 className="text-xl font-semibold mb-6">
              Get in Touch
            </h3>

            <div className="space-y-6">

              <div className="flex items-center gap-4">
                <div className="bg-green-100 text-green-500 p-3 rounded-full">
                  <FaMapMarkerAlt />
                </div>
                <p className="text-gray-600">
                 1st Floor, 10/43, Anurag Nagar, Balkeshwar, Kamla Nagar, Agra – 282005
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-blue-100 text-blue-500 p-3 rounded-full">
                  <FaPhoneAlt />
                </div>
                <p className="text-gray-600">
                  +91 87554 66995
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="bg-orange-100 text-orange-500 p-3 rounded-full">
                  <FaEnvelope />
                </div>
                <p className="text-gray-600">
                  contact@zaarix.com
                </p>
              </div>

            </div>

          </div>

          {/* Contact Form */}
          <div className="bg-white p-10 rounded-xl shadow">

            <form className="space-y-6">

              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              />

              <input
                type="text"
                placeholder="Subject"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-400"
              ></textarea>

              <button
                type="submit"
                className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}