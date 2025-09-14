"use client";
import { NavBarLink } from "./navbar-link";
import { useState } from "react";

export function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white">
      <div className="mx-[110px] ipad:mx-16 mobile:mx-6 flex flex-row items-center justify-between py-2 text-lg font-light">
        <div className="font-bold text-2xl text-maroon cursor-pointer">
          Mokruma
        </div>

        {/* Desktop & iPad links */}
        <div className="hidden ipad:flex flex-row gap-10">
          <NavBarLink textContent="Home" linkContent="/" />
          <NavBarLink textContent="Shop" linkContent="/shop" />
          <NavBarLink textContent="Blog" linkContent="/blog" />
          <NavBarLink textContent="Contact" linkContent="/contact" />
        </div>

        {/* Mobile hamburger */}
        <div className="ipad:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-maroon focus:outline-none"
          >
            {/* Simple Hamburger Icon */}
            <svg
              className="w-6 h-6 cursor-pointer"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {isOpen && (
        <div className="mx-[110px] items-end ipad:hidden bg-white px-6 pb-4 flex flex-col gap-4">
          <NavBarLink textContent="Home" linkContent="/" />
          <NavBarLink textContent="Shop" linkContent="/shop" />
          <NavBarLink textContent="Blog" linkContent="/blog" />
          <NavBarLink textContent="Contact" linkContent="/contact" />
        </div>
      )}
    </nav>
  );
}
