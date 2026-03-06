import React from "react";

export default function Technologies() {

  const tech = [
    {name:"Java", img:"https://cdn-icons-png.flaticon.com/512/226/226777.png"},
    {name:"JavaScript", img:"https://cdn-icons-png.flaticon.com/512/5968/5968292.png"},
    {name:"Vue", img:"https://cdn-icons-png.flaticon.com/512/5968/5968672.png"},
    {name:"Angular", img:"https://cdn-icons-png.flaticon.com/512/732/732212.png"},
    {name:"React", img:"https://cdn-icons-png.flaticon.com/512/1126/1126012.png"},
    {name:"PHP", img:"https://cdn-icons-png.flaticon.com/512/919/919830.png"},
    {name:"React Native", img:"https://cdn-icons-png.flaticon.com/512/1126/1126012.png"},
    {name:"CSS", img:"https://cdn-icons-png.flaticon.com/512/919/919826.png"},
    {name:"Node", img:"https://cdn-icons-png.flaticon.com/512/919/919825.png"},
    {name:"Swift", img:"https://cdn-icons-png.flaticon.com/512/5968/5968371.png"},
    {name:"HTML", img:"https://cdn-icons-png.flaticon.com/512/919/919827.png"},
    {name:"Kotlin", img:"https://cdn-icons-png.flaticon.com/512/5968/5968705.png"}
  ];

  return (
    <section  id="works" className="py-20 bg-white">

      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          TECHNOLOGIES
        </h2>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 px-6">

        {tech.map((item,index)=>(
          <div
            key={index}
            className="bg-gray-50 rounded-xl p-6 flex flex-col items-center justify-center shadow hover:shadow-lg transition"
          >
            <img
              src={item.img}
              alt={item.name}
              className="h-12 mb-3"
            />

            <p className="text-sm font-medium text-gray-700">
              {item.name}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
}