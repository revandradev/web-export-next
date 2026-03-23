"use client";

import React, { useState, useEffect } from "react";
import { Ship, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Layanan", href: "#services" },
    { name: "Kalkulator", href: "#calculator" },
    { name: "Lacak", href: "#tracking" },
    { name: "Prosedur", href: "#procedure" },
    { name: "Testimoni", href: "#testimonials" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-width-container flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="bg-primary p-2 rounded-lg group-hover:bg-secondary transition-colors">
            <Ship className="w-6 h-6 text-white" />
          </div>
          <span className={`text-xl font-bold tracking-tight transition-colors ${
            isScrolled ? "text-primary dark:text-white" : "text-white"
          }`}>
            Export<span className="text-secondary tracking-wide">ID</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                isScrolled 
                  ? "text-muted hover:text-primary dark:hover:text-white" 
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#booking"
            className={`${
              isScrolled ? "bg-primary" : "bg-accent"
            } text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-secondary transition-all hover:shadow-lg active:scale-95`}
          >
            Mulai Kirim
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className={`md:hidden p-2 transition-colors ${
            isScrolled ? "text-primary dark:text-white" : "text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-background border-t border-muted/10 p-6 flex flex-col gap-4 shadow-xl animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg font-medium text-muted"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#booking"
            className="bg-primary text-white px-6 py-4 rounded-xl text-center font-bold"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            Mulai Kirim Sekarang
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
