"use client";

import { useState } from "react";
import {
  Card,
  Button,
  Link,
  TextField,
  Label,
  InputGroup,
  Input,
} from "@heroui/react";
import { Eye, EyeSlash, Person, At, ShieldKeyhole } from "@gravity-ui/icons";
import { signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const toggleVisibility = () => setIsVisible(!isVisible);

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);

    try {
      const { data, error: authError } = await signUp.email({
        email,
        password,
        name,
        fetchOptions: {
          onSuccess: () => {
            router.push("/"); 
          },
        },
      });

      if (authError) {
        setError(authError.message || "Something went wrong during signup.");
      } else {
        setSuccess("Account created successfully! Welcome.");
        setName("");
        setEmail("");
        setPassword("");
      }
    } catch (err) {
      setError("An unexpected network error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#242323] px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-indigo-600/10 rounded-full blur-[140px] pointer-events-none" />

      <Card className="w-full max-w-md p-6 sm:p-8 bg-[#222224] border border-zinc-800 shadow-[0_30px_70px_rgba(0,0,0,0.8)] rounded-3xl relative z-10">
        <div className="flex flex-col items-center justify-center gap-1.5 pb-6 border-b border-zinc-800 mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Create an account
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-medium">
            Fill in the fields below to get started
          </p>
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-5">
          <TextField isRequired name="name" className="flex flex-col gap-1.5">
            <Label className="text-xs font-semibold tracking-wide uppercase text-zinc-300">
              Name
            </Label>

            <InputGroup className="flex items-center gap-3 border border-zinc-700 bg-[#18181b] rounded-xl px-3.5 h-12 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all duration-150">
              <Person
                className="text-zinc-300 shrink-0 pointer-events-none"
                size={18}
              />
              <Input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent text-sm outline-none border-none text-white placeholder-zinc-500 font-medium focus:ring-0 focus:outline-none"
              />
            </InputGroup>
          </TextField>

          <TextField
            isRequired
            name="email"
            type="email"
            className="flex flex-col gap-1.5"
          >
            <Label className="text-xs font-semibold tracking-wide uppercase text-zinc-300">
              Email Address
            </Label>
            <InputGroup className="flex items-center gap-3 border border-zinc-700 bg-[#18181b] rounded-xl px-3.5 h-12 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all duration-150">
              <At
                className="text-zinc-300 shrink-0 pointer-events-none"
                size={18}
              />
              <Input
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-sm outline-none border-none text-white placeholder-zinc-500 font-medium focus:ring-0 focus:outline-none"
              />
            </InputGroup>
          </TextField>

          <TextField
            isRequired
            name="password"
            className="flex flex-col gap-1.5"
          >
            <Label className="text-xs font-semibold tracking-wide uppercase text-zinc-300">
              Password
            </Label>
            <InputGroup className="flex items-center gap-3 border border-zinc-700 bg-[#18181b] rounded-xl px-3.5 h-12 focus-within:ring-2 focus-within:ring-indigo-500 focus-within:border-indigo-500 transition-all duration-150">
              <ShieldKeyhole
                className="text-zinc-300 shrink-0 pointer-events-none"
                size={18}
              />
              <Input
                type={isVisible ? "text" : "password"}
                placeholder="Choose a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-sm outline-none border-none text-white placeholder-zinc-500 font-medium focus:ring-0 focus:outline-none"
              />
              <button
                className="focus:outline-none text-zinc-400 hover:text-white transition-colors"
                type="button"
                onClick={toggleVisibility}
                aria-label="toggle password visibility"
              >
                {isVisible ? <EyeSlash size={18} /> : <Eye size={18} />}
              </button>
            </InputGroup>
          </TextField>

          {error && (
            <div className="p-3.5 text-xs font-semibold rounded-xl bg-red-500/15 text-red-400 border border-red-500/30 text-center">
              Error: {error}
            </div>
          )}

          {success && (
            <div className="p-3.5 text-xs font-semibold rounded-xl bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 text-center">
              Success: {success}
            </div>
          )}

          <Button
            type="submit"
            className="w-full font-bold rounded-xl text-sm h-12 bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-200 shadow-lg shadow-indigo-600/10 active:scale-[0.98]"
            isLoading={isLoading}
            isDisabled={isLoading}
          >
            Sign Up
          </Button>

          <div className="text-center pt-4 border-t border-zinc-800 mt-2 text-xs sm:text-sm text-zinc-400 font-medium">
            Already have an account?{" "}
            <Link
              href="/auth/signin"
              className="font-bold cursor-pointer text-xs sm:text-sm text-indigo-400 hover:text-indigo-300 transition-colors ml-1"
            >
              Sign in instead
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
