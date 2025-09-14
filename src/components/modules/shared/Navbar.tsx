"use client";

import { useState } from "react";
import Logo from "../header/Logo";
import NavLinks from "../header/NavLinks";
import { ModeToggler } from "./ModeToggler";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <header className="sticky top-2 w-full z-50 transition-colors duration-300">
      <div className="max-w-72 md:max-w-4xl mx-auto px-4 py-2 flex items-center justify-between rounded-md border border-gray-200 dark:border-gray-500 bg-background/80 backdrop-blur-sm">
        <div className="flex md:hidden">
          <Logo />
        </div>
        <div className="hidden md:flex md:justify-between md:w-full items-center gap-6">
          <Logo />
          <NavLinks />
          <ModeToggler />
        </div>

        <div className="flex md:hidden items-center gap-2">
          <ModeToggler />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-md hover:bg-secondary transition"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute top-full left-0 right-0 md:hidden z-40 overflow-hidden rounded-md border border-gray-200 dark:border-gray-600 bg-background/60 shadow-lg mt-2 max-w-72 mx-auto"
          >
            <div className="flex flex-col space-y-2 px-4 py-3">
              <NavLinks mobile />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
