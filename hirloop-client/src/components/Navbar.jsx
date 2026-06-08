"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Avatar, Button } from "@heroui/react";
import { authClient } from "@/lib/auth-client";

const navLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/company" },
  { label: "Pricing", href: "/pricing" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { data } = authClient.useSession();
  console.log(data);
  const user = data?.user;

  const handleSignOut = async () => {
    await authClient.signOut({
      callbackURL: "/auth/signin",
    });
  };

  return (
    <div className="w-full sticky top-4 inset-x-0 z-50 px-4  md:px-8">
      <nav className="container mx-auto bg-gray-850 backdrop-blur-xl border border-white/15 rounded-2xl px-6 py-3 shadow-[0_8px_32px_0_rgba(0,0,0,0.5)] transition-all duration-300">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1 font-bold text-2xl tracking-tight select-none"
          >
            <span className="text-[#38bdf8] drop-shadow-[0_0_12px_rgba(56,189,248,0.4)]">
              hire
            </span>
            <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-amber-500 bg-clip-text text-transparent font-extrabold tracking-wide drop-shadow-[0_0_15px_rgba(245,158,11,0.3)]">
              loop
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-7 text-zinc-200 text-sm font-medium">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    className="hover:text-white transition-all duration-200 hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="h-4 w-px bg-white/30" />

            <div className="flex items-center gap-5">
              {user ? (
                <>
                  <div className="flex items-center gap-3">
                    {/* <Avatar>
                      <Avatar.Image alt={user.name} src={user?.image} />
                      <Avatar.Fallback>{user.name}</Avatar.Fallback>
                    </Avatar> */}
                    <span className="text-zinc-200 text-sm font-medium hidden lg:inline-block max-w-30 truncate">
                      {user.name}
                    </span>
                  </div>

                  <Button
                    radius="lg"
                    size="sm"
                    onClick={handleSignOut}
                    className="bg-zinc-800 hover:bg-red-950/40 border border-zinc-700 text-zinc-300 hover:text-red-400 hover:border-red-900/50 font-semibold text-xs px-4 transition-all duration-200"
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/signin"
                    className="text-indigo-400 text-sm font-bold hover:text-indigo-300 transition-colors duration-200 drop-shadow-[0_0_6px_rgba(129,140,248,0.2)]"
                  >
                    Sign In
                  </Link>

                  <Button
                    radius="lg"
                    className="bg-[#5c54f3] hover:bg-[#4f46e5] text-white font-semibold text-sm px-5 shadow-[0_0_20px_rgba(79,70,229,0.4)] active:scale-95 transition-all"
                  >
                    <Link href="/auth/signup">Get Started</Link>
                  </Button>
                </>
              )}
            </div>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-zinc-200 hover:text-white focus:outline-none transition-colors"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden mt-4 bg-zinc-950/95 border border-white/15 rounded-xl p-4 flex flex-col gap-4 shadow-xl">
            <ul className="flex flex-col gap-3 text-zinc-200 text-sm font-medium">
              {navLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="hover:text-white block py-1 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <hr className="border-white/10" />

            <div className="flex flex-col gap-3">
              {user ? (
                <>
                  <div className="flex items-center gap-3 py-1 px-2 rounded-lg bg-white/5">
                    <div className="h-8 w-8 rounded-full bg-linear-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white text-sm">
                      {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </div>
                    <span className="text-zinc-200 text-sm font-medium truncate">
                      {user.name}
                    </span>
                  </div>
                  <Button
                    radius="lg"
                    className="w-full bg-red-950/20 hover:bg-red-950/40 border border-red-900/30 text-red-400 font-semibold text-sm transition-all"
                    onClick={() => {
                      setIsOpen(false);
                      handleSignOut();
                    }}
                  >
                    Sign Out
                  </Button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/signin"
                    onClick={() => setIsOpen(false)}
                    className="text-indigo-400 font-bold text-sm text-center py-2"
                  >
                    Sign In
                  </Link>
                  <Button
                    radius="lg"
                    className="w-full bg-[#5c54f3] text-white font-semibold shadow-[0_0_15px_rgba(79,70,229,0.3)]"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link
                      href="/auth/signup"
                      className="w-full h-full flex items-center justify-center"
                    >
                      Get Started
                    </Link>
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
