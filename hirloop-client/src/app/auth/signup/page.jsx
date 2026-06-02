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
import { Radio, RadioGroup } from "@heroui/react";

export default function SignupPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [plan, setPlan] = useState("seeker");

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
        role: plan,
        // autoSignIn: true,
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
    <div className="flex min-h-screen items-center justify-center bg-[#121214] px-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

      <Card className="w-full max-w-md p-6 sm:p-8 bg-[#1c1c1f] border border-zinc-800/80 shadow-[0_30px_70px_rgba(0,0,0,0.6)] rounded-[24px] relative z-10 backdrop-blur-md">
        <div className="flex flex-col items-center justify-center gap-2 pb-6 border-b border-zinc-800/60 mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white bg-linear-to-r from-white via-zinc-200 to-zinc-400 bg-clip-text">
            Create an account
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-medium">
            Fill in the fields below to get started
          </p>
        </div>

        <form onSubmit={handleSignup} className="flex flex-col gap-5">
          <TextField isRequired name="name" className="flex flex-col gap-2">
            <Label className="text-[11px] font-bold tracking-wider uppercase text-zinc-400 px-0.5">
              Name
            </Label>
            <InputGroup className="flex items-center gap-3 border border-zinc-800 bg-[#141416] rounded-xl px-4 h-12 focus-within:ring-1.5 focus-within:ring-indigo-500/50 focus-within:border-indigo-500 transition-all duration-200">
              <Person
                className="text-zinc-500 shrink-0 pointer-events-none"
                size={18}
              />
              <Input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-transparent text-sm outline-none border-none text-white placeholder-zinc-600 font-medium focus:ring-0 focus:outline-none"
              />
            </InputGroup>
          </TextField>

          <TextField
            isRequired
            name="email"
            type="email"
            className="flex flex-col gap-2"
          >
            <Label className="text-[11px] font-bold tracking-wider uppercase text-zinc-400 px-0.5">
              Email Address
            </Label>
            <InputGroup className="flex items-center gap-3 border border-zinc-800 bg-[#141416] rounded-xl px-4 h-12 focus-within:ring-1.5 focus-within:ring-indigo-500/50 focus-within:border-indigo-500 transition-all duration-200">
              <At
                className="text-zinc-500 shrink-0 pointer-events-none"
                size={18}
              />
              <Input
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-sm outline-none border-none text-white placeholder-zinc-600 font-medium focus:ring-0 focus:outline-none"
              />
            </InputGroup>
          </TextField>

          <TextField isRequired name="password" className="flex flex-col gap-2">
            <Label className="text-[11px] font-bold tracking-wider uppercase text-zinc-400 px-0.5">
              Password
            </Label>
            <InputGroup className="flex items-center gap-3 border border-zinc-800 bg-[#141416] rounded-xl px-4 h-12 focus-within:ring-1.5 focus-within:ring-indigo-500/50 focus-within:border-indigo-500 transition-all duration-200">
              <ShieldKeyhole
                className="text-zinc-500 shrink-0 pointer-events-none"
                size={18}
              />
              <Input
                type={isVisible ? "text" : "password"}
                placeholder="Choose a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-sm outline-none border-none text-white placeholder-zinc-600 font-medium focus:ring-0 focus:outline-none"
              />
              <button
                className="focus:outline-none text-zinc-500 hover:text-zinc-300 transition-colors"
                type="button"
                onClick={toggleVisibility}
                aria-label="toggle password visibility"
              >
                {isVisible ? <EyeSlash size={18} /> : <Eye size={18} />}
              </button>
            </InputGroup>
          </TextField>

          <div className="flex flex-col gap-2">
            <Label className="text-[11px] font-bold tracking-wider uppercase text-zinc-400 px-0.5">
              Account Type
            </Label>
            <RadioGroup
              value={plan}
              onValueChange={setPlan}
              name="plan-orientation"
              orientation="horizontal"
              className="w-full"
            >
              <div className="grid grid-cols-2 gap-3 w-full">
                <div
                  onClick={() => setPlan("seeker")}
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all duration-200 min-h-13 select-none ${
                    plan === "seeker"
                      ? "bg-indigo-600/10 border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.15)]"
                      : "bg-[#141416] border-zinc-800/80 hover:border-zinc-700 hover:bg-[#18181b]"
                  }`}
                >
                  <Radio value="seeker" className="sr-only" />
                  <span
                    className={`text-xs font-semibold transition-colors ${plan === "seeker" ? "text-indigo-400" : "text-zinc-300"}`}
                  >
                    Job Seeker
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${plan === "seeker" ? "border-indigo-500" : "border-zinc-700"}`}
                  >
                    {plan === "seeker" && (
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                    )}
                  </div>
                </div>

                <div
                  onClick={() => setPlan("recruiter")}
                  className={`flex items-center justify-between p-3.5 rounded-xl border cursor-pointer transition-all duration-200 min-h-13 select-none ${
                    plan === "recruiter"
                      ? "bg-indigo-600/10 border-indigo-500 shadow-[0_0_15px_rgba(79,70,229,0.15)]"
                      : "bg-[#141416] border-zinc-800/80 hover:border-zinc-700 hover:bg-[#18181b]"
                  }`}
                >
                  <Radio value="recruiter" className="sr-only" />
                  <span
                    className={`text-xs font-semibold transition-colors ${plan === "recruiter" ? "text-indigo-400" : "text-zinc-300"}`}
                  >
                    Recruiter
                  </span>
                  <div
                    className={`w-4 h-4 rounded-full border flex items-center justify-center transition-all ${plan === "recruiter" ? "border-indigo-500" : "border-zinc-700"}`}
                  >
                    {plan === "recruiter" && (
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                    )}
                  </div>
                </div>
              </div>
            </RadioGroup>
          </div>

          {error && (
            <div className="p-3 text-xs font-semibold rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 text-center">
              Error: {error}
            </div>
          )}

          {success && (
            <div className="p-3 text-xs font-semibold rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-center">
              Success: {success}
            </div>
          )}

          <Button
            type="submit"
            className="w-full font-bold rounded-xl text-sm h-12 bg-indigo-600 hover:bg-indigo-500 text-white transition-all duration-200 shadow-md shadow-indigo-600/10 active:scale-[0.98] mt-2"
            isLoading={isLoading}
            isDisabled={isLoading}
          >
            Sign Up
          </Button>

          <div className="text-center pt-4 border-t border-zinc-800/60 mt-1 text-xs sm:text-sm text-zinc-500 font-medium">
            Already have an account?{" "}
            <Link
              href="/auth/signin"
              className="font-bold cursor-pointer text-xs sm:text-sm text-indigo-400 hover:text-indigo-300 transition-colors ml-0.5"
            >
              Sign in instead
            </Link>
          </div>
        </form>
      </Card>
    </div>
  );
}
