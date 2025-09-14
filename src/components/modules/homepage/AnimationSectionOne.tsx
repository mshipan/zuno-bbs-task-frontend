"use client";

import { FC, useEffect, useRef } from "react";
import img1 from "@/assets/images/1.avif";
import img2 from "@/assets/images/2.avif";
import img3 from "@/assets/images/3.avif";
import img4 from "@/assets/images/4.avif";
import img5 from "@/assets/images/5.avif";
import img6 from "@/assets/images/6.avif";
import img7 from "@/assets/images/7.jpg";
import Image from "next/image";

const AnimationSectionOne: FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imagesWrapperRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let circleDone = false;
    const handleScroll = () => {
      const section = sectionRef.current;
      const imagesWrapper = imagesWrapperRef.current;
      if (!section || !imagesWrapper) return;
      const scrollY = window.scrollY;
      const windowH = window.innerHeight;
      const sectionTop = section.offsetTop;
      const offset = scrollY - sectionTop;

      // 1. Horizontal scroll effect (first 100vh of section)
      if (offset >= 0 && offset < windowH) {
        // Reset any absolute positioning
        const children = imagesWrapper.children;
        for (let i = 0; i < children.length; i++) {
          const child = children[i] as HTMLElement;
          child.style.position = "";
          child.style.left = "";
          child.style.top = "";
          child.style.transform = "";
        }
        // Calculate total width to scroll (imagesWrapper.scrollWidth - viewport)
        const totalScroll = imagesWrapper.scrollWidth - window.innerWidth;
        const progress = Math.min(offset / windowH, 1);
        imagesWrapper.style.transform = `translateX(-${
          totalScroll * progress
        }px)`;
        circleDone = false;
      }

      // 2. Circle formation (after 100vh of scroll)
      if (offset >= windowH && !circleDone) {
        imagesWrapper.style.transform = ""; // clear horizontal transform
        const radius = 150; // radius for circle layout
        // Compute (x,y) coords for 7 images evenly on a circle
        const positions = Array.from({ length: 7 }, (_, i) => {
          const angle = (i * 2 * Math.PI) / 7;
          return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
        });
        const children = imagesWrapper.children;
        for (let i = 0; i < children.length; i++) {
          const child = children[i] as HTMLElement;
          child.style.position = "absolute";
          child.style.left = "50%";
          child.style.top = "50%";
          // Center the image and then move it by (x,y)
          child.style.transform = `translate(-50%, -50%) translate(${positions[i].x}px, ${positions[i].y}px)`;
        }
        circleDone = true;
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const images = [
    { src: img1, alt: "image 1" },
    { src: img2, alt: "image 2" },
    { src: img3, alt: "image 3" },
    { src: img4, alt: "image 4" },
    { src: img5, alt: "image 5" },
    { src: img6, alt: "image 6" },
    { src: img7, alt: "image 7" },
  ];
  return (
    <section ref={sectionRef} className="relative w-full h-[200vh]">
      {/* Sticky full-screen container for images */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
        <div ref={imagesWrapperRef} className="flex items-center gap-4">
          {images.map((img, i) => (
            <Image
              key={i}
              src={img.src}
              alt={img.alt}
              className="w-48 h-48 rounded-2xl"
            />
          ))}
        </div>
      </div>
      {/* Text content that appears inside the circle */}
      <div className="absolute top-[100vh] left-0 w-full flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">
            A gentle space to understand yourself
          </h2>
          <p>Your mental wellness journey starts now</p>
        </div>
      </div>
    </section>
  );
};

export default AnimationSectionOne;
