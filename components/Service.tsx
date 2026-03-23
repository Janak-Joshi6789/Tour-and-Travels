"use client";

import React from "react";
import { services } from "@/data/services";

export default function Services() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {services.map((service) => (
        <div
          key={service.id}
          className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
        >
          <div className="text-green-600 text-3xl mb-4">{service.icon}</div>
          <h3 className="text-xl font-bold mb-2">{service.title}</h3>
          <p className="text-gray-600">{service.description}</p>
        </div>
      ))}
    </div>
  );
}