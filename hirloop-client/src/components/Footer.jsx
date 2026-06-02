import React from "react";
import Link from "next/link";

const footerSections = [
  {
    title: "Product",
    links: [
      { label: "Job discovery", href: "/jobs" },
      { label: "Worker AI", href: "/worker-ai" },
      { label: "Companies", href: "/companies" },
      { label: "Salary data", href: "/salary" },
    ],
  },
  {
    title: "Navigations",
    links: [
      { label: "Help center", href: "/help" },
      { label: "Career library", href: "/library" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Brand Guideline", href: "/brand" },
      { label: "Newsroom", href: "/news" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="w-full mt-auto relative bg-[#030303] text-zinc-300 font-sans border-t border-zinc-900/80 overflow-hidden pt-16 pb-8 px-6 md:px-12">
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] opacity-25 pointer-events-none"
        style={{
          backgroundSize: "4rem 4rem",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 0%, #000 40%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 0%, #000 40%, transparent 100%)",
        }}
      />

      <div className="container mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-4 pb-16">
          <div className="md:col-span-5 flex flex-col gap-5">
            <Link
              href="/"
              className="flex items-center gap-1 font-bold text-2xl tracking-tight select-none"
            >
              <span className="text-[#38bdf8] drop-shadow-[0_0_10px_rgba(56,189,248,0.4)]">
                hire
              </span>

              <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-amber-500 bg-clip-text text-transparent font-extrabold tracking-wide drop-shadow-[0_0_12px_rgba(245,158,11,0.3)]">
                loop
              </span>
            </Link>
            <p className="text-zinc-500 text-sm max-w-sm leading-relaxed">
              The AI-native career platform. Built for people who take their
              work seriously.
            </p>
          </div>

          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {footerSections.map((section, idx) => (
              <div key={idx} className="flex flex-col gap-4">
                <h4 className="text-indigo-400 text-sm font-bold tracking-wider drop-shadow-[0_0_8px_rgba(129,140,248,0.15)]">
                  {section.title}
                </h4>

                <ul className="flex flex-col gap-3 text-xs sm:text-sm font-normal">
                  {section.links.map((link, linkIdx) => (
                    <li key={linkIdx}>
                      <Link
                        href={link.href}
                        className="text-zinc-400 hover:text-white transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-zinc-900/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-zinc-900/60 border border-zinc-800/40 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>

            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-[#4f46e5] hover:bg-[#5a52ff] text-white shadow-[0_0_15px_rgba(79,70,229,0.4)] transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 4.22 2.62 7.83 6.35 9.31-.09-.79-.17-2 .03-2.86.19-.78 1.22-5.17 1.22-5.17s-.31-.62-.31-1.54c0-1.44.84-2.52 1.88-2.52.89 0 1.32.67 1.32 1.47 0 .89-.57 2.23-.86 3.47-.25 1.04.52 1.88 1.54 1.88 1.85 0 3.27-1.95 3.27-4.77 0-2.5-1.79-4.24-4.35-4.24-2.96 0-4.7 2.22-4.7 4.52 0 .89.34 1.85.77 2.38.09.1.1.19.07.29-.08.33-.26 1.05-.29 1.19-.05.19-.16.23-.36.14-1.34-.62-2.17-2.57-2.17-4.14 0-3.37 2.45-6.47 7.06-6.47 3.71 0 6.59 2.64 6.59 6.17 0 3.68-2.32 6.64-5.54 6.64-1.08 0-2.1-.56-2.45-1.22l-.67 2.54c-.24.93-.9 2.09-1.34 2.81C10.08 21.75 11.02 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2z" />
              </svg>
            </a>

            <a
              href="#"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-zinc-900/60 border border-zinc-800/40 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-xs sm:text-sm text-zinc-500 font-medium">
            <span>Copyright 2026 — HireLoop</span>
            <div className="hidden sm:block h-3 w-px bg-zinc-800" />
            <div className="flex items-center gap-3">
              <Link
                href="/terms"
                className="hover:text-zinc-300 transition-colors"
              >
                Terms & Policy
              </Link>
              <span>-</span>
              <Link
                href="/privacy"
                className="hover:text-zinc-300 transition-colors"
              >
                Privacy Guideline
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
