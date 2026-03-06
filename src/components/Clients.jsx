import React from "react";

export default function Clients() {

const clients = [
"https://cdn.worldvectorlogo.com/logos/britannia-industries-logo.svg",
"https://cdn.worldvectorlogo.com/logos/paypal-2.svg",
"https://cdn.worldvectorlogo.com/logos/visa.svg",
"https://cdn.worldvectorlogo.com/logos/react-2.svg",
"https://cdn.worldvectorlogo.com/logos/microsoft.svg",
"https://cdn.worldvectorlogo.com/logos/google-icon.svg",
"https://cdn.worldvectorlogo.com/logos/amazon-icon-1.svg",
"https://cdn.worldvectorlogo.com/logos/netflix-3.svg",
"https://cdn.worldvectorlogo.com/logos/slack-new-logo.svg",
"https://cdn.worldvectorlogo.com/logos/airbnb.svg",
"https://cdn.worldvectorlogo.com/logos/spotify-2.svg",
"https://cdn.worldvectorlogo.com/logos/uber.svg"
];

return(

<section className="py-16 bg-gray-50">

<h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
OUR CLIENTS
</h2>

<div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 px-6">

{clients.map((logo,index)=>(
<div
className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex items-center justify-center"
key={index}
>
<img
src={logo}
alt="client"
className="h-10 object-contain"
/>
</div>
))}

</div>

</section>

)

}