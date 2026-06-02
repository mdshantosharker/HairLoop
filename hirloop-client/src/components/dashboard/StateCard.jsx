"use client";

import { Card } from "@heroui/react";
import { CircleCheck, FileText, Person, Thunderbolt } from "@gravity-ui/icons";

export function StateCard() {
  const stats = [
    {
      title: "Total Job Posts",
      value: "48",
      icon: FileText,
      color:
        "group-hover:text-blue-400 group-hover:bg-blue-500/10 group-hover:border-blue-500/30",
    },
    {
      title: "Total Applicants",
      value: "1,284",
      icon: Person,
      color:
        "group-hover:text-purple-400 group-hover:bg-purple-500/10 group-hover:border-purple-500/30",
    },
    {
      title: "Active Jobs",
      value: "18",
      icon: Thunderbolt,
      color:
        "group-hover:text-emerald-400 group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30",
    },
    {
      title: "Jobs Closed",
      value: "32",
      icon: CircleCheck,
      color:
        "group-hover:text-rose-400 group-hover:bg-rose-500/10 group-hover:border-rose-500/30",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-7xl mx-auto p-4">
      {stats.map((stat, index) => (
        <Card
          key={index}
          className="bg-blue-500/10 backdrop-blur-xl border border-zinc-800/60 p-6 rounded-[22px] flex flex-col gap-5 shadow-2xl relative overflow-hidden group hover:border-zinc-700 hover:bg-[#161619] transition-all duration-300"
        >
          <div
            className={`w-11 h-11 rounded-xl bg-gray-800 border border-zinc-800 flex items-center justify-center text-zinc-400 shadow-inner transition-all duration-300 ${stat.color}`}
          >
            <stat.icon className="size-5 transition-transform duration-300 group-hover:scale-110" />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-zinc-500 tracking-wider uppercase">
              {stat.title}
            </span>
            <span className="text-3xl font-extrabold text-white tracking-tight sm:text-4xl">
              {stat.value}
            </span>
          </div>

          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-zinc-700 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </Card>
      ))}
    </div>
  );
}
