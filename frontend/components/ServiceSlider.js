import React, { useState } from "react";
import Image from "next/image";
import ServiceModal from "./ServiceModal";

import Service1Icon from "../public/img/services/service-icon1.svg";
import Service2Icon from "../public/img/services/service-icon2.svg";
import Service3Icon from "../public/img/services/service-icon3.svg";

const services = [
  {
    image: Service1Icon,
    name: "Pharmacy",
    description:
      "A fully stocked pharmacy with high-quality medications, supplements, and healthcare products to ensure your pet's wellness and vitality.",
  },
  {
    image: Service2Icon,
    name: "Breed-specific Haircuts",
    description:
      "Expert grooming services tailored to your pet's breed standards, focusing on style, hygiene, and a stress-free experience for every furry friend.",
  },
  {
    image: Service3Icon,
    name: "Cloths",
    description:
      "A premium collection of stylish, comfortable, and durable pet apparel, perfect for any season or special occasion to keep your pet looking their best.",
  },
];

const ServiceSlider = () => {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {services.map((service, index) => {
        return (
          <div
            className="border border-primary/20 bg-cream min-h-[560px] rounded-[66px] py-16 px-8 flex flex-col items-start"
            key={index}
          >
            <div className="mb-9 relative w-16 h-16">
              <Image src={service.image} fill alt={service.name} />
            </div>
            <div className="text-[26px] font-medium mb-4">{service.name}</div>
            <div className="text-[20px] mb-8 flex-1">{service.description}</div>
            <div className="w-full flex justify-center">
              <button 
                onClick={() => setSelectedService(service)}
                className="mt-auto bg-primary text-white w-full max-w-[280px] py-3.5 rounded-full font-bold hover:bg-primary/90 transition-all text-center shadow-md whitespace-nowrap"
              >
                {service.name === "Breed-specific Haircuts" ? "Check Charges & Book" : "Buy Now"}
              </button>
            </div>
          </div>
        );
      })}
      {selectedService && (
        <ServiceModal 
          service={selectedService} 
          onClose={() => setSelectedService(null)} 
        />
      )}
    </div>
  );
};

export default ServiceSlider;
