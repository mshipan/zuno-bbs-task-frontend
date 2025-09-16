"use client";

import z1 from "@/assets/images/z1.svg";
import Image from "next/image";
import { motion } from "framer-motion";

const DesktopFooter = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="pointer-events-auto fixed inset-0 z-0 h-screen w-full bg-[#1f3634] flex flex-col justify-between translate-y-16"
    >
      {/* Background Logo */}
      <div className="absolute w-full overflow-hidden px-16">
        <Image
          src={z1}
          alt="Footer Background Logo"
          className="w-full object-cover"
        />
      </div>

      {/* Footer Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 py-12 mt-auto pointer-events-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 text-white">
          {/* Logo */}
          <div className="col-span-1">
            <p className="text-lg font-bold">zuno</p>
          </div>

          {/* Explore */}
          <div>
            <h4 className="font-semibold mb-2 text-[#98a581]">Explore</h4>
            <ul className="space-y-1 text-sm">
              <li>About Zuno</li>
              <li>Learn</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-2 text-[#98a581]">Company</h4>
            <ul className="space-y-1 text-sm">
              <li>Careers</li>
              <li>Terms of service</li>
              <li>Privacy policy</li>
              <li>Contact us</li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-semibold mb-2 text-[#98a581]">Follow us</h4>
            <ul className="space-y-1 text-sm">
              <li>Instagram</li>
              <li>TikTok</li>
              <li>Twitter</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="flex flex-col gap-6">
            <h4 className="font-semibold mb-2 text-[#98a581]">Newsletter</h4>
            <div className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Email Address"
                className="px-3 py-2 rounded-md text-black mb-2 border border-[#98a581] placeholder:text-[#98a581]"
              />
              <p className="text-xs mt-1">
                We only share your information in accordance with our privacy
                policy.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="text-[10px] text-gray-400 mt-12 border-t border-gray-600 pt-4 pb-8">
          Nullam quis risus eget urna mollis ornare vel eu leo. Integer posuere
          erat a ante venenatis dapibus posuere velit aliquet. Duis mollis, est
          non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem
          nec elit. Nulla vitae elit libero, a <br /> pharetra augue. © Zuno
          2025. All rights reserved.
        </div>
      </div>
    </motion.footer>
  );
};

export default DesktopFooter;
