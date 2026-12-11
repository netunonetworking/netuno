"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "@/components/icons";

export function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const update = () => setIsVisible(window.scrollY > window.innerHeight);
    update();
    window.addEventListener("scroll", update, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <button
      type="button"
      aria-label="Voltar ao topo"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      className={`fixed bottom-6 right-6 z-40 hidden h-12 w-12 place-items-center rounded-[14px] border border-ink/10 bg-white/90 shadow-[0_12px_30px_-14px_rgba(7,7,48,.35)] backdrop-blur transition-all duration-700 hover:border-brand hover:text-brand md:grid ${isVisible ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={1.8} />
    </button>
  );
}
