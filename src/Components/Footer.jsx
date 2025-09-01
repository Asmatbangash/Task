import React from "react";
import { assets } from "../assets/assets";

function Footer() {
  return (
    <footer className="bg-[#2D2D2D] text-white px-6 sm:px-10 lg:px-20 py-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Logo + Description */}
        <aside className="space-y-4 text-center sm:text-left">
          <img
            src={assets.logo}
            alt="logo"
            className="w-32 h-auto mx-auto sm:mx-0"
          />
          <p className="text-sm leading-relaxed">
            The Passion Physique — Personalized coaching that empowers your
            fitness journey with science, passion, and purpose.
          </p>
        </aside>

        {/* Services */}
        <nav className="text-center sm:text-left">
          <h6 className="text-lg font-semibold mb-4">Services</h6>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:underline cursor-pointer">Branding</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Design</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Marketing</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Advertisement</a>
            </li>
          </ul>
        </nav>

        {/* Company */}
        <nav className="text-center sm:text-left">
          <h6 className="text-lg font-semibold mb-4">Company</h6>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:underline cursor-pointer">About us</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Contact</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Jobs</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Press kit</a>
            </li>
          </ul>
        </nav>

        {/* Legal */}
        <nav className="text-center sm:text-left">
          <h6 className="text-lg font-semibold mb-4">Legal</h6>
          <ul className="space-y-2 text-sm">
            <li>
              <a className="hover:underline cursor-pointer">Terms of use</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Privacy policy</a>
            </li>
            <li>
              <a className="hover:underline cursor-pointer">Cookie policy</a>
            </li>
          </ul>
        </nav>
      </div>

      {/* Bottom line */}
      <div className="border-t border-gray-600 mt-10 pt-6 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} The Passion Physique. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
