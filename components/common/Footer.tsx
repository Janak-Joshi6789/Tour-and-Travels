import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 py-12 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="mb-4 text-2xl font-bold text-blue-400">
              Siddha Cave Travels
            </h3>
            <p className="text-sm leading-7 text-gray-300">
              Your trusted travel partner for tours, holidays, ticketing, and
              unforgettable travel experiences.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/packages">Packages</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Services</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>Tour Packages</li>
              <li>Hotel Booking</li>
              <li>Flight Ticketing</li>
              <li>Visa Services</li>
              <li>Adventure Trips</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-lg font-semibold">Contact Info</h4>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>Bhaktapur, Nepal</li>
              <li>+977-9800000000</li>
              <li>info@siddhacavetravels.com</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-800 pt-6 text-center text-sm text-gray-400">
          © 2026 Siddha Cave Travels & Tours. All rights reserved.
        </div>
      </div>
    </footer>
  );
}