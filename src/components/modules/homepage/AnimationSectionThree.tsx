"use client";

import bg from "@/assets/images/threeBg.avif";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const AnimationSectionThree = () => {
  const ref = useRef(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Width animates (left-right expansion)
  const width = useTransform(scrollYProgress, [0, 0.7], ["40%", "100%"]);

  // Fixed height (not animated)
  const fixedHeight = "80%";

  // Border radius transitions
  const borderRadius = useTransform(
    scrollYProgress,
    [0.5, 0.8],
    ["40px", "0px"]
  );

  // Text appears gradually
  const textOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.6, 0.6], [30, 0]);
  const imageOpacity = useTransform(scrollYProgress, [0.7, 0.9], [1, 0.2]);

  return (
    <section
      ref={ref}
      className="h-[300vh] relative px-6 md:px-20 bg-zinc-200 dark:bg-zinc-900"
    >
      {/* Sticky full screen container */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Background image with opacity transition */}
        <motion.div
          style={{ opacity: imageOpacity }}
          className="absolute inset-0 z-0"
        >
          <Image
            src={bg}
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        {/* Expanding shape */}
        <motion.div
          style={{
            width,
            height: fixedHeight,
            borderRadius,
          }}
          className="absolute top-1/2 left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 border border-white shadow-xl overflow-hidden transition-all ease-in-out duration-300"
        >
          {/* Text block inside */}
          <motion.div
            style={{ opacity: textOpacity, y: textY }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="absolute bottom-10 left-10 text-black px-10 py-14 rounded-xl bg-white shadow-md max-w-xs"
          >
            <div className="text-xs uppercase tracking-wide mb-2 text-gray-600">
              Personal Growth
            </div>
            <div className="text-2xl font-bold leading-tight">
              Feel more human <br /> every day
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AnimationSectionThree;
