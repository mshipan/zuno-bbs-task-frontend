import { FC } from "react";
import { Button } from "@/components/ui/button";

const Hero: FC = () => {
  return (
    <section className="w-full min-h-[80vh] flex items-center justify-center px-4 sm:px-6 md:px-8 bg-zinc-200 dark:bg-zinc-900">
      <div className="max-w-4xl w-full text-center flex flex-col items-center gap-6">
        <p className="text-xs sm:text-sm md:text-base font-medium text-primary/70 bg-muted px-4 py-1 rounded-full">
          Personal Growth
        </p>

        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
          Feel more <br className="hidden md:inline" />
          human every day
        </h1>

        <Button className="px-6 sm:px-8 py-4 sm:py-5 text-sm sm:text-base md:text-lg rounded-full bg-lime-300 dark:bg-foreground text-primary/70 dark:text-primary-foreground hover:bg-lime-400 transition-all duration-200">
          Request demo
        </Button>
      </div>
    </section>
  );
};

export default Hero;
