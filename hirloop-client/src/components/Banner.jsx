"use client";
import React from "react";

import { motion } from "motion/react";

const trendingPositions = [
  { id: 1, label: "Product Designer" },
  { id: 2, label: "AI Engineering" },
  { id: 3, label: "Dev-ops Engineer" },
];

const stats = [
  {
    id: 1,
    value: "50K",
    label: "Active Jobs",
    icon: (
      <svg
        className="w-5 h-5 text-zinc-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    id: 2,
    value: "12K",
    label: "Companies",
    icon: (
      <svg
        className="w-5 h-5 text-zinc-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    id: 3,
    value: "2M",
    label: "Job Seekers",
    icon: (
      <svg
        className="w-5 h-5 text-zinc-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7a3 3 0 110 6 3 3 0 010-6z"
        />
      </svg>
    ),
  },
  {
    id: 4,
    value: "97%",
    label: "Satisfaction Rate",
    icon: (
      <svg
        className="w-5 h-5 text-zinc-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.907c.961 0 1.36 1.246.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.564-.385-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
        />
      </svg>
    ),
  },
];

const springTransition = { type: "spring", stiffness: 70, damping: 18 };

export default function Banner() {
  return (
    <section className="relative w-full min-h-screen bg-[#030303] text-white flex flex-col items-center justify-start pt-24 sm:pt-32 pb-16 px-4 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.4, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,#1e1b4b_0%,transparent_60%)] pointer-events-none"
      />

      <div className="container w-full mx-auto text-center flex flex-col items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800/60 text-[10px] sm:text-xs tracking-wider text-zinc-400 font-mono mb-6 sm:mb-8 backdrop-blur-sm shadow-lg max-w-full text-center justify-center select-none"
        >
          <span className="text-sm shrink-0">💼</span>
          <span>
            <span className="text-white font-bold">50,000+</span> NEW JOBS THIS
            MONTH
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springTransition, delay: 0.15 }}
          className="lg:text-7xl text-5xl md:text-6xl font-bold tracking-tight leading-[1.2] sm:leading-tight drop-shadow-md px-2"
        >
          Find Your Dream Job Today
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: "easeInOut" }}
          className="text-zinc-400 text-xs sm:text-base max-w-xl mt-4 px-4 sm:px-0 leading-relaxed"
        >
          HireLoop connects top talent with world-class companies. Browse
          thousands of curated opportunities and land your next role — faster.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ...springTransition, delay: 0.45 }}
          whileHover={{
            scale: 1.01,
            boxShadow: "0px 20px 40px rgba(79, 70, 229, 0.15)",
          }}
          className="w-full max-w-3xl mt-8 sm:mt-10 bg-[#121214]/90 border border-zinc-800 rounded-2xl p-2 flex flex-col sm:flex-row items-center gap-2 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          <div className="w-full flex items-center gap-3 px-3 py-2">
            <svg
              className="w-5 h-5 text-zinc-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Job title, skill or company"
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>

          <div className="hidden sm:block h-6 w-px bg-zinc-800" />

          <div className="w-full flex items-center gap-3 px-3 py-2 border-t border-zinc-800/60 sm:border-t-0">
            <svg
              className="w-5 h-5 text-zinc-500 shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Location or Remote"
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.03, backgroundColor: "#5a52ff" }}
            whileTap={{ scale: 0.96 }}
            className="w-full sm:w-auto bg-[#4f46e5] text-white p-3 rounded-xl transition-all flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/30 font-medium"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-2 mt-5 text-[11px] sm:text-xs px-2"
        >
          <span className="text-zinc-500">Trending Position:</span>
          {trendingPositions.map((position, idx) => (
            <motion.span
              key={position.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 + idx * 0.1, ...springTransition }}
              whileHover={{ scale: 1.05, borderColor: "#52525b" }}
              whileTap={{ scale: 0.95 }}
              className="px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-zinc-300 cursor-pointer transition-colors whitespace-nowrap"
            >
              {position.label}
            </motion.span>
          ))}
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: "easeOut" }}
          className="relative w-full flex flex-col items-center select-none mt-4 sm:mt-0"
        >
          <div className="absolute top-1/4 w-[85%] h-64 bg-indigo-600/35 rounded-full blur-[90px] pointer-events-none" />
          <div className="absolute top-1/3 w-[65%] h-40 bg-blue-500/25 rounded-full blur-[70px] pointer-events-none" />

          <div className="relative w-full min-h-45 sm:h-auto sm:aspect-2/1 overflow-hidden flex flex-col justify-end pt-20 pb-8 sm:pb-12">
            <div className="absolute inset-0 w-full h-full">
              <motion.div
                initial={{ scale: 1.15, opacity: 0 }}
                animate={{ scale: 1, opacity: 0.9 }}
                transition={{ duration: 1.8, delay: 0.7, ease: "linear" }}
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: "url('/globe.png')" }}
              />
            </div>

            <h3 className="relative z-10 lg:text-7xl text-xl font-medium tracking-tight text-zinc-200 px-4 mx-auto leading-snug drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] text-center max-w-7xl lg:pb-20">
              Assisting over{" "}
              <span className="text-white font-bold underline decoration-indigo-500 decoration-2 underline-offset-4">
                15,000 job seekers
              </span>{" "}
              find their dream positions.
            </h3>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full mt-6 sm:mt-10 px-2 sm:px-0">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + idx * 0.12, ...springTransition }}
              whileHover={{
                y: -6,
                borderColor: "rgba(99, 102, 241, 0.4)",
                boxShadow: "0px 15px 30px rgba(0,0,0,0.4)",
              }}
              className="bg-gray-900 border border-zinc-800 rounded-2xl p-4 sm:p-6 flex flex-col items-start gap-3 text-left transition-colors duration-300 shadow-xl"
            >
              <div className="p-2 rounded-xl bg-zinc-900/50 border border-zinc-800/40 shrink-0">
                {stat.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  {stat.value}
                </span>
                <span className="text-zinc-500 text-[10px] sm:text-xs font-medium mt-0.5 sm:mt-1">
                  {stat.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
