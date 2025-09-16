import t1 from "@/assets/images/t1.avif";
import t2 from "@/assets/images/t2.avif";
import t3 from "@/assets/images/t3.avif";
import t4 from "@/assets/images/t4.avif";
import t5 from "@/assets/images/t5.avif";
import t6 from "@/assets/images/t6.avif";
import t7 from "@/assets/images/t7.avif";
import t8 from "@/assets/images/t8.avif";
import Image from "next/image";

const AnimationSectionFour = () => {
  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-zinc-200 dark:bg-zinc-900 flex items-center justify-center"
      style={{ overflowX: "hidden" }} // extra safety
    >
      {/* Center background image */}
      <div className="relative w-[60vw] h-[60vh] rounded-2xl overflow-hidden shadow-lg z-10">
        <Image src={t5} alt="Center" fill className="object-cover" priority />
      </div>

      {/* Surrounding images (responsive vw/% positions to avoid overflow) */}

      {/* Top Left */}
      <div
        className="absolute rounded-xl overflow-hidden z-0"
        style={{
          top: "-6%",
          left: "2%",
          width: "20vw",
          height: "20vw",
        }}
      >
        <Image src={t1} alt="t1" fill className="object-cover" />
      </div>

      {/* Top Right */}
      <div
        className="absolute rounded-xl overflow-hidden z-0"
        style={{
          top: "-6%",
          right: "2%",
          width: "20vw",
          height: "20vw",
        }}
      >
        <Image src={t2} alt="t2" fill className="object-cover" />
      </div>

      {/* Bottom Left */}
      <div
        className="absolute rounded-xl overflow-hidden z-0"
        style={{
          bottom: "-6%",
          left: "2%",
          width: "20vw",
          height: "20vw",
        }}
      >
        <Image src={t3} alt="t3" fill className="object-cover" />
      </div>

      {/* Bottom Right */}
      <div
        className="absolute rounded-xl overflow-hidden z-0"
        style={{
          bottom: "-7%",
          right: "2%",
          width: "20vw",
          height: "20vw",
        }}
      >
        <Image src={t4} alt="t4" fill className="object-cover" />
      </div>

      {/* Mid Top */}
      <div
        className="absolute rounded-xl overflow-hidden z-0 left-1/2 -translate-x-1/2"
        style={{
          top: "-18%",
          width: "60vw",
          height: "16vw",
        }}
      >
        <Image src={t6} alt="t6" fill className="object-cover" />
      </div>

      {/* Mid Bottom */}
      <div
        className="absolute rounded-xl overflow-hidden z-0 left-1/2 -translate-x-1/2"
        style={{
          bottom: "-14%",
          width: "62vw",
          height: "14vw",
        }}
      >
        <Image src={t7} alt="t7" fill className="object-cover" />
      </div>

      {/* Mid Left */}
      <div
        className="absolute rounded-xl overflow-hidden z-0"
        style={{
          left: "-18%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "32vw",
          height: "16vw",
        }}
      >
        <Image src={t8} alt="t8" fill className="object-cover" />
      </div>

      {/* Mid Right */}
      <div
        className="absolute rounded-xl overflow-hidden z-0"
        style={{
          right: "-18%",
          top: "50%",
          transform: "translateY(-50%)",
          width: "32vw",
          height: "16vw",
        }}
      >
        <Image src={t1} alt="t1 again" fill className="object-cover" />
      </div>
    </div>
  );
};

export default AnimationSectionFour;
