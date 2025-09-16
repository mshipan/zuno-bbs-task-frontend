/* eslint-disable react-hooks/rules-of-hooks */
"use client";

import s1 from "@/assets/images/s1.avif";
import s2 from "@/assets/images/s2.avif";
import s3 from "@/assets/images/s3.avif";
import s4 from "@/assets/images/s4.avif";
import s5 from "@/assets/images/s5.avif";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const AnimationSectionTwo = () => {
  const images = [
    { img: s1, alt: "s1 img" },
    { img: s2, alt: "s2 img" },
    { img: s3, alt: "s3 img" },
    { img: s4, alt: "s4 img" },
    { img: s5, alt: "s5 img" },
  ];

  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <div
      ref={containerRef}
      className="relative h-[300vh] bg-zinc-200 dark:bg-zinc-900"
    >
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div className="relative w-1/2 flex justify-center items-center">
          {images.map((image, i) => {
            const x = useTransform(smoothScroll, [0, 1.04], [i * 600, 0.5]);

            return (
              <motion.div
                key={i}
                style={{ x, zIndex: images.length - i }}
                className="absolute w-[32rem] h-[32rem] rounded-xl overflow-hidden shadow-2xl"
              >
                <Image
                  src={image.img}
                  alt={image.alt}
                  fill
                  className="object-cover"
                />
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="w-1/2 p-10"
          style={{
            x: useTransform(smoothScroll, [0, 0.5, 2], [300, 0, -300]),
            opacity: useTransform(smoothScroll, [0.1, 0.5, 0.9], [0, 1, 1]),
          }}
        >
          <h1 className="text-6xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
            Your mental wellness <br /> journey starts now
          </h1>
        </motion.div>
      </div>
    </div>
  );
};

export default AnimationSectionTwo;
