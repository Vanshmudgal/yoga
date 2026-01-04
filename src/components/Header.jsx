import React from "react";

const Header = () => {
  return (
    <header className="bg-orange-400 p-5 text-white">
      <h1 className="text-3xl font-bold">Enterprise Yoga Blog</h1>
      <nav className="mt-2">
        <a href="#home" className="mr-6 hover:underline">
          Home
        </a>
        <a href="#about" className="mr-6 hover:underline">
          About
        </a>
        <a href="#contact" className="hover:underline">
          Contact
        </a>
      </nav>
    </header>
  );
};

export default Header;
