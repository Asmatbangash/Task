import { useState } from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { assets } from "../assets/assets";
import { NavLink } from "react-router-dom";
import Button from "./Button";

function Hero({ heading, paragraph }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Plans", href: "/plans" },
    { name: "Books", href: "/books" }, // use "#books" if it's same-page section
    { name: "1-on-1 Session", href: "/session" },
    { name: "Supplement Guidance", href: "/guidance" },
    { name: "Library", href: "/library" },
    { name: "FAQs", href: "/faqs" },
    { name: "Certificate", href: "/certificate" },
  ];

  return (
    <div className="w-full">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav
          aria-label="Global"
          className="flex items-center justify-between p-6 lg:px-12"
        >
          <NavLink to={"/"}>
            <div className="flex items-center">
              <img alt="Logo" src={assets.logo} className="h-8 w-auto" />
            </div>
          </NavLink>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex justify-center items-center lg:gap-x-6">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  `text-sm font-semibold ${
                    isActive ? "text-[#ff0000]" : "text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
            <Button
              className=" bg-[#FF3131] text-white py-2 px-6 text-sm sm:text-base md:text-lg"
              text={"Login or registery"}
            />
          </div>
        </nav>

        {/* Mobile Nav */}
        <Dialog
          open={mobileMenuOpen}
          onClose={setMobileMenuOpen}
          className="lg:hidden"
        >
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-[#003560dd] p-6 sm:max-w-sm sm:ring-1 sm:ring-white">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-white"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>

            <div className="mt-6 flow-root">
              <div className="space-y-2 py-6">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2 text-base font-semibold ${
                        isActive ? "text-blue-300" : "text-white"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ))}
                <Button
                  className="bg-[#ff0000] text-white  py-2 px-6  text-sm sm:text-base md:text-lg"
                  text={"Login or registery"}
                />
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>

      {/* Hero Section */}
      <div className="relative isolate px-6 pt-15 lg:px-8">
        <div className="mx-auto sm:py-4 lg:pt-20">
          <div className="text-center">
            <h1 className="text-6xl font-bold tracking-tight text-white max-sm:text-3xl max-sm:mb-5">
              {heading}
            </h1>
            <p className="mt-2 text-white">{paragraph}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
