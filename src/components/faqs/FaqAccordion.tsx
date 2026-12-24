"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/shaadigraphs";

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#141311]/15 border-y border-[#141311]/15">
      {FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-2">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full py-5 flex items-center justify-between gap-6 text-left cursor-pointer min-h-[56px]"
            >
              <span className="font-editorial text-2xl sm:text-3xl text-[#141311]">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#8F7040] shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {isOpen && (
              <div className="pb-6 pr-8 text-sm sm:text-base text-[#5C574F] leading-relaxed">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
