"use client";

import { FC, useRef } from "react";
import img1 from "@/assets/images/1.avif";
import img2 from "@/assets/images/2.avif";
import img3 from "@/assets/images/3.avif";
import img4 from "@/assets/images/4.avif";
import img5 from "@/assets/images/5.avif";
import img6 from "@/assets/images/6.avif";
import img7 from "@/assets/images/7.jpg";
import img8 from "@/assets/images/8.avif";
import img9 from "@/assets/images/9.avif";
import img10 from "@/assets/images/10.avif";
import img11 from "@/assets/images/11.avif";
import img12 from "@/assets/images/12.avif";
import img13 from "@/assets/images/13.avif";
import img14 from "@/assets/images/14.avif";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";

const AnimationSectionOne: FC = () => {
  const images = [
    { src: img1, alt: "image 1" },
    { src: img2, alt: "image 2" },
    { src: img3, alt: "image 3" },
    { src: img4, alt: "image 4" },
    { src: img5, alt: "image 5" },
    { src: img6, alt: "image 6" },
    { src: img7, alt: "image 7" },
    { src: img8, alt: "image 8" },
    { src: img9, alt: "image 9" },
    { src: img10, alt: "image 10" },
    { src: img11, alt: "image 11" },
    { src: img12, alt: "image 12" },
    { src: img13, alt: "image 13" },
    { src: img14, alt: "image 14" },
  ];

  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 0.3, 1], ["0%", "0%", "-100%"]);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100vh] bg-zinc-200 dark:bg-zinc-900"
    >
      <motion.div
        style={{ y }}
        className="sticky top-0 flex items-center gap-6 px-12 overflow-hidden"
      >
        <div className="flex items-center gap-6 w-[calc(100%-50%)] ml-[-12rem] mr-[-12rem]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="w-96 h-96 relative flex-shrink-0"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover rounded-lg"
              />
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="px-12 pt-32 flex flex-col items-center gap-2"
      >
        <p className="text-sm md:text-base font-medium text-primary/70 capitalize tracking-wide bg-muted w-fit text-center px-4 py-1 rounded-full">
          Personal Growth
        </p>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight md:whitespace-nowrap">
          A gentle space to understand yourself
        </h1>
      </motion.div>
    </section>
  );
};

export default AnimationSectionOne;
