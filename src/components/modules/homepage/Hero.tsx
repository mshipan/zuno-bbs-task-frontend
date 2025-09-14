import { FC } from "react";
import { Button } from "@/components/ui/button";

const Hero: FC = () => {
  return (
    <section className="relative w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background via-background/80 to-background"></div>

      <div className="max-w-2xl flex flex-col items-center gap-4">
        <p className="text-sm md:text-base font-medium text-primary/70 capitalize tracking-wide bg-muted w-fit text-center px-4 py-1 rounded-full">
          Personal Growth
        </p>

        <h1 className="text-3xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight md:whitespace-nowrap">
          Feel more <br className="hidden md:block" />
          human every day
        </h1>

        <Button className="px-8 py-6 text-base md:text-lg rounded-full bg-lime-300 dark:bg-foreground text-primary/70 dark:text-primary-foreground hover:bg-lime-400 cursor-pointer">
          Request demo
        </Button>
      </div>
    </section>
  );
};

export default Hero;
