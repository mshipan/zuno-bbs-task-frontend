"use client";

import g1 from "@/assets/images/g1.avif";
import Image from "next/image";

import i1 from "@/assets/images/1.avif";
import i2 from "@/assets/images/2.avif";
import i3 from "@/assets/images/3.avif";
import i4 from "@/assets/images/4.avif";
import i5 from "@/assets/images/5.avif";
import i6 from "@/assets/images/6.avif";
import i7 from "@/assets/images/7.jpg";
import i8 from "@/assets/images/8.avif";
import i9 from "@/assets/images/9.avif";
import i10 from "@/assets/images/10.avif";
import i11 from "@/assets/images/11.avif";
import i12 from "@/assets/images/12.avif";
import i13 from "@/assets/images/13.avif";
import i14 from "@/assets/images/14.avif";

import Marquee from "react-fast-marquee";

const GridSection = () => {
  const images = [
    { img: i1, alt: "img 1" },
    { img: i2, alt: "img 2" },
    { img: i3, alt: "img 3" },
    { img: i4, alt: "img 4" },
    { img: i5, alt: "img 5" },
    { img: i6, alt: "img 6" },
    { img: i7, alt: "img 7" },
    { img: i8, alt: "img 8" },
    { img: i9, alt: "img 9" },
    { img: i10, alt: "img 10" },
    { img: i11, alt: "img 11" },
    { img: i12, alt: "img 12" },
    { img: i13, alt: "img 13" },
    { img: i14, alt: "img 14" },
  ];

  return (
    <div className="min-h-screen bg-zinc-200 dark:bg-zinc-900 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-6 gap-6">
            {/* Main image */}
            <div className="relative h-64 sm:h-80 md:row-span-6 md:h-[40rem] rounded-xl overflow-hidden">
              <Image
                src={g1}
                alt="main img"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Text section */}
            <div className="bg-secondary w-full rounded-xl p-6 sm:p-10 md:row-span-4 flex flex-col gap-3 justify-center">
              <p className="text-xs sm:text-sm md:text-base font-medium text-primary/70 capitalize tracking-wide bg-muted w-fit text-center px-3 py-1 rounded-full">
                Ready to automate?
              </p>
              <h1 className="font-bold text-xl sm:text-2xl md:text-3xl leading-snug">
                Stay on top of your recurring <br /> payments with ease
              </h1>
            </div>

            {/* Marquee images */}
            <div className="w-full rounded-xl h-32 sm:h-40 md:row-span-2">
              <Marquee
                gradient={false}
                speed={50}
                pauseOnHover={true}
                className="flex items-center h-full"
              >
                {images.map((image, i) => (
                  <div
                    key={i}
                    className="relative w-40 sm:w-52 h-24 sm:h-36 mx-2"
                  >
                    <Image
                      src={image.img}
                      alt={image.alt}
                      fill
                      className="object-cover rounded-lg shadow-md"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                  </div>
                ))}
              </Marquee>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GridSection;
