import { useState } from "react";
import Logo from "../assets/Logo.svg";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative w-full">
      <div className="flex items-center justify-between w-full">
        <img src={Logo} alt="Logo" width={43} height={47} />

        {/* Desktop Menu */}
        <div className="hidden md:flex flex-row gap-5">
          <a href="#">About us</a>
          <a href="#">Services</a>
          <a href="#">How we work</a>
          <a href="#">Testimonials</a>
          <a href="#">FAQ</a>
        </div>

        <button className="hidden md:block border rounded-lg border-[#A9FF5C] px-4 py-2">
          Get In Touch
        </button>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX size={30} /> : <HiMenu size={30} />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="absolute top-16 left-0 right-0 z-50 flex flex-col items-center gap-4 bg-[#090d06] border border-[#A9FF5C] rounded-lg p-6 md:hidden">
          <a href="#" onClick={() => setIsOpen(false)}>
            About us
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            Services
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            How we work
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            Testimonials
          </a>
          <a href="#" onClick={() => setIsOpen(false)}>
            FAQ
          </a>
          <button className="border rounded-lg border-[#A9FF5C] px-4 py-2 w-full">
            Get In Touch
          </button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
