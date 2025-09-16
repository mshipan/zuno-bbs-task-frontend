"use client";

import React from "react";

const MobileFooter = () => {
  return (
    <footer className="bg-[#1f3634] text-white w-full px-6 py-8">
      {/* Logo */}
      <div className="mb-6">
        <p className="text-lg font-bold">zuno</p>
      </div>

      {/* Sections */}
      <div className="flex flex-col gap-6">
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
        <div>
          <h4 className="font-semibold mb-2 text-[#98a581]">Newsletter</h4>
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Email Address"
              className="flex-1 px-3 py-2 rounded-md text-black border border-[#98a581] placeholder:text-[#98a581]"
            />
            <button className="bg-[#98a581] px-4 py-2 rounded-md text-black">
              &rarr;
            </button>
          </div>
          <p className="text-xs mt-1">
            We only share your information in accordance with our privacy
            policy.
          </p>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-[10px] text-gray-400 mt-8 border-t border-gray-600 pt-4">
        Nullam quis risus eget urna mollis ornare vel eu leo. Integer posuere
        erat a ante venenatis dapibus posuere velit aliquet. Duis mollis, est
        non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem
        nec elit. Nulla vitae elit libero, a pharetra augue. © Zuno 2025. All
        rights reserved.
      </div>
    </footer>
  );
};

export default MobileFooter;
