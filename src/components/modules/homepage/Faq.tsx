import { Accordion as AccordionPrimitive } from "radix-ui";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
} from "@/components/ui/accordion";
import { PlusIcon } from "lucide-react";

const Faq = () => {
  const items = [
    {
      id: "1",
      title: "What is Zuno?",
      content:
        "Zuno combines AI technology with real psychology-based techniques, offering support that adapts to your mood, routine, and specific challenges like anxiety, sleep, libido, and focus.",
    },
    {
      id: "2",
      title: "Is Zuno a replacement for therapy?",
      content:
        "No. Zuno is a powerful daily tool for emotional well-being, but it’s not a medical service or a substitute for professional therapy. It’s here to support you, not replace clinical care.",
    },
    {
      id: "3",
      title: "Who is Zuno for?",
      content:
        "Zuno is designed for women aged 18–35 who want to better understand their mental and emotional health using modern, tech-savvy tools — no stigma, no pressure.",
    },
    {
      id: "4",
      title: "How does the AI actually help?",
      content:
        "Zuno uses AI to learn your patterns, suggest personalized exercises, monitor your emotional shifts, and guide you through breathing, journaling, focus-building, and self-awareness practices.",
    },
    {
      id: "5",
      title: "What kind of issues can Zuno help me with?",
      content:
        "Zuno helps with everyday mental health challenges like anxiety, sleep issues, low libido, poor focus, emotional eating, and burnout — all in one gentle, beautiful space.",
    },
    {
      id: "6",
      title: "Can I use Zuno every day?",
      content:
        "Absolutely. Zuno was built to support your daily rhythms—from your morning energy to nighttime rest.",
    },
  ];

  return (
    <div className="bg-zinc-200 dark:bg-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-8 lg:px-10 py-12 sm:py-16 md:py-20">
        {/* Section Header */}
        <div className="flex flex-col items-center gap-3 text-center">
          <p className="text-xs sm:text-sm md:text-base font-medium text-primary/70 capitalize tracking-wide bg-muted w-fit text-center px-3 sm:px-4 py-1 rounded-full">
            Questions?
          </p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 sm:mb-6 leading-snug md:leading-tight">
            We’re here to help
          </h1>
        </div>

        {/* Accordion */}
        <div className="mt-6 sm:mt-10">
          <Accordion
            type="single"
            collapsible
            className="w-full border-y border-y-gray-200"
            defaultValue="3"
          >
            {items.map((item) => (
              <AccordionItem
                value={item.id}
                key={item.id}
                className="py-3 sm:py-4"
              >
                <AccordionPrimitive.Header className="flex">
                  <AccordionPrimitive.Trigger className="focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 items-center justify-between gap-3 rounded-md py-2 text-left text-sm sm:text-base md:text-lg font-semibold transition-all outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-state=open]>svg]:rotate-180 [&[data-state=open]>svg>path:last-child]:rotate-90 [&[data-state=open]>svg>path:last-child]:opacity-0">
                    {item.title}
                    <PlusIcon
                      size={18}
                      className="pointer-events-none shrink-0 opacity-60 transition-transform duration-200"
                      aria-hidden="true"
                    />
                  </AccordionPrimitive.Trigger>
                </AccordionPrimitive.Header>
                <AccordionContent className="text-muted-foreground pb-2 text-sm sm:text-base md:text-lg leading-relaxed">
                  {item.content}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </div>
  );
};

export default Faq;
