import { useState } from 'react';
import Logo from '../assets/Logo.png';
import { FaSearch } from "react-icons/fa";
import { CiHeart } from "react-icons/ci";
import { FaShoppingCart } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";

const Navbar = () => {
  return (
    <header className="w-full border-b border-gray-200">

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <button className="md:hidden">
              <GiHamburgerMenu className='w-9' />
            </button>
            <img src={`${Logo}`} className="w-8 h-8" alt="Logo Icon" />
          </div>
          
          <h1 className="text-3xl font-extrabold tracking-[0.1em]">LOGO</h1>

          <div className="flex items-center gap-4 md:gap-6">
            <FaSearch className="w-9 cursor-pointer" />
            <CiHeart className="w-9 cursor-pointer" />
            <FaShoppingCart className="w-9 cursor-pointer" />
            <span className="hidden md:inline font-bold text-sm cursor-pointer">ENG</span>
          </div>
        </div>

        <nav className="hidden md:flex justify-center gap-12 font-bold text-sm uppercase tracking-wider">
          <a href="#" className="hover:opacity-60 transition">Shop</a>
          <a href="#" className="hover:opacity-60 transition">Skills</a>
          <a href="#" className="hover:opacity-60 transition">Stories</a>
          <a href="#" className="hover:opacity-60 transition">About</a>
          <a href="#" className="hover:opacity-60 transition">Contact Us</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;