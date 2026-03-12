"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex">
      {/* Left: Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 sm:px-12 lg:px-16">
        <div className="mx-auto w-full max-w-md">
          <Link href="/" className="inline-flex items-center gap-2 mb-8">
            <Image src="/logo.png" alt="OpenMed" width={140} height={40} className="h-8 w-auto" />
          </Link>

          <h1 className="text-3xl font-bold text-openmed-secondary">Welcome back</h1>
          <p className="mt-2 text-base text-openmed-text-muted">
            Log in to manage your appointments and health records.
          </p>

          {/* Social Login Buttons */}
          <div className="mt-8 space-y-3">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-openmed-muted-border bg-white px-4 py-3.5 text-sm font-semibold text-openmed-secondary hover:bg-openmed-muted transition-colors"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Continue with Google
            </button>
            <button
              type="button"
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-openmed-muted-border bg-white px-4 py-3.5 text-sm font-semibold text-openmed-secondary hover:bg-openmed-muted transition-colors"
            >
              <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
              </svg>
              Continue with Apple
            </button>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-openmed-muted-border" />
            <span className="text-sm text-openmed-text-muted">or continue with email</span>
            <div className="h-px flex-1 bg-openmed-muted-border" />
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-openmed-secondary mb-1">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="you@example.com"
                className="w-full rounded-xl border border-openmed-muted-border px-4 py-3 text-base text-openmed-secondary placeholder:text-openmed-text-muted focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20"
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="password" className="block text-sm font-medium text-openmed-secondary">
                  Password
                </label>
                <Link href="#" className="text-sm font-medium text-openmed-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                placeholder="Enter your password"
                className="w-full rounded-xl border border-openmed-muted-border px-4 py-3 text-base text-openmed-secondary placeholder:text-openmed-text-muted focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-openmed-primary py-3.5 text-base font-semibold text-white hover:bg-openmed-primary-hover transition-colors shadow-sm"
            >
              Log in
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-openmed-text-muted">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="font-semibold text-openmed-primary hover:underline">
              Sign up for free
            </Link>
          </p>
        </div>
      </div>

      {/* Right: Decorative Panel */}
      <div className="hidden lg:flex lg:flex-1 relative overflow-hidden gradient-primary">
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/assets/2148814212.jpg"
            alt=""
            fill
            className="object-cover"
          />
        </div>
        <div className="relative flex flex-col justify-center px-16 text-white">
          <h2 className="text-4xl font-bold leading-tight">
            Your health,<br />our priority.
          </h2>
          <p className="mt-4 text-lg text-white/80 max-w-md leading-relaxed">
            Join thousands of patients who trust OpenMed to find the right doctor, compare prices,
            and book appointments instantly.
          </p>
          <div className="mt-10 flex items-center gap-4">
            <div className="flex -space-x-3">
              {["#7c3aed", "#0891b2", "#dc2626", "#16a34a"].map((color) => (
                <div
                  key={color}
                  className="h-10 w-10 rounded-full border-2 border-white/30"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            <div>
              <div className="text-sm font-semibold">15,000+ patients</div>
              <div className="text-xs text-white/70">already trust us</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
