"use client";
import { usePathname, useSearchParams } from "next/navigation";
import { useTransition } from "react";

const SUPPORTED = ["en", "es"] as const;

export function LanguageSwitcher() {
  const pathname = usePathname();
  const params = useSearchParams();
  const [, startTransition] = useTransition();
  const current = (params.get("lang") || "en").toLowerCase();
  function setLang(lang: string) {
    startTransition(() => {
      const p = new URLSearchParams(params.toString());
      if (lang === "en") p.delete("lang");
      else p.set("lang", lang);
      window.location.href =
        pathname + (p.toString() ? `?${p.toString()}` : "");
    });
  }
  return (
    <div className="flex gap-1 rounded-full bg-brand-charcoal/60 border border-brand-medium-gray/40 px-2 py-1 text-[11px]">
      {SUPPORTED.map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          data-state={current === l ? "on" : "off"}
          className={`px-2 py-0.5 rounded-full font-medium transition ${
            current === l
              ? "bg-electric-blue text-black"
              : "text-brand-light-gray hover:text-white"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

// Translation helper moved to shared server-safe module in lib/i18n.ts
