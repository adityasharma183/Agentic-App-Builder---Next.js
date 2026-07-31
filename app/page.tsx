'use client'
import { HoleBackground } from "@/components/animate-ui/components/backgrounds/hole";
import { Badge } from "@/components/ui/badge";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth, SignInButton } from "@clerk/nextjs";
import { CheckoutButton } from "@clerk/nextjs/experimental";
import { ArrowRight, Zap, ChevronRight, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { FEATURES, PLACEHOLDERS, STEPS, SUGGESTIONS } from "@/lib/data";
import { PRICING_PLANS } from "@/lib/constants";


import {
  BlueTitle,
  GrayTitle,
  SectionHeading,
  SectionLabel,
} from "@/components/reuseable";

export default function Home() {
  const { isSignedIn, has } = useAuth();
  const router = useRouter();
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [prompt, setPrompt] = useState("");
  const [placeholderIndex, setPlaceholderIndex] = useState(0);
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = () => {
    if (!prompt.trim() || !isSignedIn) return;
    router.push(`/workspace?prompt=${encodeURIComponent(prompt.trim())}`);
  };
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (isFocused || prompt) return;
    const t = setInterval(() => {
      setPlaceholderIndex((i) => (i + 1) % PLACEHOLDERS.length);
    }, 3000);
    return () => clearInterval(t);
  }, [isFocused, prompt]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 200) + "px";
  }, [prompt]);
  const handleSuggestion = (s: string) => {
    setPrompt(s);
    textareaRef.current?.focus();
  };
  return (
    <main className="min-h-screen bg-[#0a0a0a] selection:bg-white/20">
      {/* ──--------------------------- HERO ──────────────────────────────────────────── */}
      <section className="relative h-screen flex flex-col items-center overflow-hidden px-4 pb-24 pt-40 text-center">
          <HoleBackground
          strokeColor="rgba(255,255,255,0.05)" // blur
          className="absolute inset-0 h-full w-full"
          style={{
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.5) 50%, transparent 100%)",
          }}
        />

         <Badge variant="outline" className="gap-2 p-4 backdrop-blur-sm">
          <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Powered by Agentic AI
        </Badge>
        <h1 className="mx-auto max-w-3xl text-balance font-serif text-5xl leading-tight tracking-tight sm:text-6xl lg:text-7xl z-10" >

          <GrayTitle>Forge your dream</GrayTitle>
          <br />
          <BlueTitle>from a single prompt.</BlueTitle>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-balance text-base leading-relaxed text-white/40 z-10">
          Describe what you want to build. AI writes the code, picks the
          packages, and renders a live preview all inside your browser.
        </p>

        {/* Prompt Box*/}

        <div className="relative mx-auto mt-12 w-full max-w-2xl">
          <div
            className={cn(
              "rounded-2xl border bg-[#111111] duration-200",
              isFocused
                ? "border-white/20 ring-1 ring-white/8"
                : "border-white/8"
            )}
          >
            <textarea
              ref={textareaRef}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              placeholder={PLACEHOLDERS[placeholderIndex]}
              rows={1}
              className="w-full resize-none bg-transparent px-5 pb-4 pt-5 text-sm placeholder:text-white/20 focus:outline-none sm:text-base"
              style={{ minHeight: 56, maxHeight: 200 }}
            />

            <div className="flex items-center justify-between border-t border-white/6 px-4 py-2.5">
              <span className="text-xs text-white/20">
                Press ⏎ to generate · Shift+⏎ for new line
              </span>

              {isSignedIn ? (
                <Button
                  onClick={handleSubmit}
                  disabled={!prompt.trim()}
                  className="h-8 rounded-full px-5 font-semibold"
                  variant={prompt.trim() ? "default" : "secondary"}
                >
                  Generate
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              ) : (
                <SignInButton mode="modal">
                  <Button className="h-8 rounded-full bg-white px-5 font-semibold">
                    Generate
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </SignInButton>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => handleSuggestion(s)}
                className="rounded-full border border-white/8 bg-white/4 px-3 py-1.5 text-xs text-white/40 hover:border-white/15 hover:bg-white/8 hover:text-white/70"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <p className="mt-10 text-xs text-white/20">
          No credit card required · 10 free generations on sign up
        </p>
        
      </section>

      <section className="relative mx-auto mt-40 max-w-7xl px-6">

  {/* Heading */}

  <div className="mb-16 text-center">
    <Badge variant="outline" className="mb-5">
      AI Workspace
    </Badge>

    <h2 className="text-4xl font-bold tracking-tight md:text-6xl">
      Watch your app come to life
    </h2>

    <p className="mx-auto mt-5 max-w-3xl text-lg text-white/50">
      Build production-ready applications with AI. Generate frontend,
      backend, APIs, authentication, databases and deploy instantly.
    </p>
  </div>

  <div className="grid gap-6 lg:grid-cols-[270px_1fr]">

    {/* ================= Sidebar ================= */}

    <aside className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-6">

      <div className="mb-8 flex items-center gap-3">

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-xl font-bold">
          B
        </div>

        <div>
          <h3 className="font-semibold">BuildAI</h3>
          <p className="text-xs text-white/40">
            AI Workspace
          </p>
        </div>

      </div>

      <div className="space-y-2">

        {[
          "Dashboard",
          "My Apps",
          "Templates",
          "AI Agents",
          "Deployments",
          "Analytics",
          "Team",
          "Billing",
          "Settings",
        ].map((item, i) => (
          <button
            key={item}
            className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm transition ${
              i === 0
                ? "bg-cyan-500/15 text-cyan-400"
                : "text-white/60 hover:bg-white/5 hover:text-white"
            }`}
          >
            {item}

            {i === 0 && (
              <div className="h-2 w-2 rounded-full bg-cyan-400" />
            )}
          </button>
        ))}

      </div>

      <div className="mt-10 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-4">

        <p className="text-xs uppercase tracking-wider text-cyan-400">
          Credits
        </p>

        <h2 className="mt-2 text-3xl font-bold">
          428
        </h2>

        <p className="mt-2 text-xs text-white/50">
          72 credits used this month
        </p>

      </div>

    </aside>

    {/* ================= Main ================= */}

    <div className="space-y-6">

      {/* Prompt */}

      <div className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-6">

        <div className="mb-5 flex items-center justify-between">

          <div>

            <p className="text-xs uppercase tracking-widest text-cyan-400">
              AI Prompt
            </p>

            <h3 className="mt-2 text-xl font-semibold">
              SaaS CRM Generator
            </h3>

          </div>

          <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs text-emerald-400">
            Generating...
          </span>

        </div>

        <div className="rounded-2xl border border-white/10 bg-black/40 p-5">

          <p className="leading-8 text-white/70">
            Create a modern CRM platform with authentication,
            Stripe subscriptions, customer management,
            AI assistant, analytics dashboard,
            email notifications and responsive admin panel.
          </p>

        </div>

        <div className="mt-6 flex flex-wrap gap-2">

          {[
            "Next.js 15",
            "React 19",
            "TypeScript",
            "Tailwind CSS",
            "Node.js",
            "MongoDB",
            "Prisma",
            "Stripe",
            "Clerk",
          ].map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs"
            >
              {tech}
            </span>
          ))}

        </div>

      </div>

      {/* Two Cards */}

      <div className="grid gap-6 xl:grid-cols-2">

        {/* Progress */}

        <div className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-6">

          <h3 className="mb-6 text-xl font-semibold">
            AI Generation Progress
          </h3>

          <div className="space-y-5">

            {[
              ["Understanding Prompt", "Completed"],
              ["Generating UI Components", "Completed"],
              ["Creating Database Schema", "Completed"],
              ["Building REST APIs", "Completed"],
              ["Adding Authentication", "Completed"],
              ["Integrating Stripe", "Running"],
              ["Deploying Preview", "Pending"],
            ].map(([step, status]) => (

              <div
                key={step}
                className="flex items-center justify-between"
              >

                <span className="text-white/60">
                  {step}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs ${
                    status === "Completed"
                      ? "bg-emerald-500/20 text-emerald-400"
                      : status === "Running"
                      ? "bg-cyan-500/20 text-cyan-400"
                      : "bg-white/10 text-white/50"
                  }`}
                >
                  {status}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Stack */}

        <div className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-6">

          <h3 className="mb-6 text-xl font-semibold">
            Generated Tech Stack
          </h3>

          <div className="grid grid-cols-2 gap-3">

            {[
              "Next.js 15",
              "React 19",
              "Tailwind CSS",
              "TypeScript",
              "Node.js",
              "Express.js",
              "MongoDB",
              "Prisma ORM",
              "Clerk Auth",
              "Stripe",
              "Cloudinary",
              "Vercel",
            ].map((tech) => (

              <div
                key={tech}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-center text-sm font-medium"
              >
                {tech}
              </div>

            ))}

          </div>

        </div>

      </div>

      {/* Bottom Cards */}

      <div className="grid gap-6 xl:grid-cols-[1fr_320px]">

        {/* Recent Projects */}

        <div className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-6">

          <h3 className="mb-6 text-xl font-semibold">
            Recent Projects
          </h3>

          <div className="space-y-4">

            {[
              {
                name: "Food Delivery Platform",
                stack: "React • Node • MongoDB",
                status: "Live",
              },
              {
                name: "AI Resume Builder",
                stack: "Next.js • Clerk • Prisma",
                status: "Completed",
              },
              {
                name: "Hospital ERP",
                stack: "React • Express • PostgreSQL",
                status: "Generating",
              },
              {
                name: "Fitness Tracker",
                stack: "React Native • Firebase",
                status: "Deploying",
              },
            ].map((app) => (

              <div
                key={app.name}
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] p-5"
              >

                <div>

                  <h4 className="font-semibold">
                    {app.name}
                  </h4>

                  <p className="mt-1 text-sm text-white/40">
                    {app.stack}
                  </p>

                </div>

                <span className="rounded-full bg-cyan-500/15 px-3 py-1 text-xs text-cyan-400">
                  {app.status}
                </span>

              </div>

            ))}

          </div>

        </div>

        {/* Analytics */}

        <div className="rounded-3xl border border-white/10 bg-[#0d0d0d] p-6">

          <h3 className="mb-6 text-xl font-semibold">
            Analytics
          </h3>

          <div className="space-y-5">

            {[
              ["Apps Built", "126"],
              ["Deployments", "94"],
              ["Build Success", "98.4%"],
              ["AI Credits", "428"],
              ["Lines of Code", "132K"],
              ["Components", "742"],
            ].map(([label, value]) => (

              <div
                key={label}
                className="flex items-center justify-between rounded-xl bg-white/5 p-4"
              >

                <span className="text-white/50">
                  {label}
                </span>

                <span className="font-semibold">
                  {value}
                </span>

              </div>

            ))}

          </div>

        </div>

      </div>

    </div>

  </div>

</section>

 {/* ── FEATURES ──────────────────────────────────────────────────────── */}
      <section className="px-4 pb-32">
        <div className="mx-auto mb-14 max-w-5xl text-center">
          <SectionLabel>Everything you need</SectionLabel>
          <SectionHeading gray="From prompt" blue="to production." />
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/6 bg-white/6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, label, desc }) => (
            <div
              key={label}
              className="group bg-[#0a0a0a] p-7 hover:bg-[#0f0f0f]"
            >
              <div className="mb-4 flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 bg-white/4 group-hover:border-white/15 group-hover:bg-white/8">
                <Icon className="h-4 w-4 text-white/60 group-hover:text-blue-400/70" />
              </div>
              <p className="mb-2 text-sm font-semibold">{label}</p>
              <p className="text-sm leading-relaxed text-white/40">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 pb-32">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <SectionLabel>How it works</SectionLabel>
          <SectionHeading gray="Four steps" blue="to a working app." />
        </div>

        <div className="mx-auto max-w-3xl">
          {STEPS.map((step, i) => (
            <div key={step.number} className="flex gap-6">
              <div className="flex flex-col items-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/4">
                  <span className="font-mono text-xs font-semibold text-white/50">
                    {step.number}
                  </span>
                </div>

                {i < STEPS.length - 1 && (
                  <div className="mt-2 h-full w-px bg-white/6" />
                )}
              </div>

              <div className="pb-10 pt-1.5">
                <p className="mb-1.5 text-sm font-semibold sm:text-base">
                  {step.label}
                </p>

                <p className="text-sm leading-relaxed text-white/40">
                  {step.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      {/* PRICING */}
      <section className="px-4 pb-32">
        <div className="mx-auto mb-14 max-w-5xl text-center">
          <SectionLabel>Simple pricing</SectionLabel>
          <SectionHeading gray="Start free," blue="scale when ready." />

          <p className="mx-auto mt-4 max-w-sm text-sm text-white/35">
            No credit card required. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
          {PRICING_PLANS.map((plan) => {
            const planOrder: Record<string, number> = {
              free: 0,
              starter: 1,
              pro: 2,
            };
            const activePlanKey = isSignedIn
              ? has?.({ plan: "pro" })
                ? "pro"
                : has?.({ plan: "starter" })
                ? "starter"
                : "free"
              : null;

            const isActive = isSignedIn && activePlanKey === plan.key;
            const isDowngrade =
              isSignedIn &&
              activePlanKey !== null &&
              !isActive &&
              planOrder[plan.key] < planOrder[activePlanKey];

            return (
              <div
                key={plan.key}
                className={cn(
                  "relative flex flex-col rounded-2xl border p-7 transition-colors",
                  plan.featured
                    ? "border-blue-500/25 bg-blue-500/4"
                    : "border-white/8 bg-[#0f0f0f]"
                )}
              >
                {/* Most popular pill */}
                {plan.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="rounded-full border border-blue-500/20 bg-[#0a0a0a] px-3 py-1 text-[11px] font-medium text-blue-400">
                      Most popular
                    </span>
                  </div>
                )}

                {/* Plan name + active badge */}
                <div className="mb-1 flex items-center gap-2">
                  <p className="text-sm font-semibold text-white/90">
                    {plan.label}
                  </p>
                  {isActive && (
                    <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-2 py-0.5 text-[10px] font-medium text-blue-400">
                      Active
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mb-6 text-xs leading-relaxed text-white/35">
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-1 flex items-baseline gap-1">
                  <span className="font-serif text-4xl">
                    {plan.price === 0 ? (
                      <GrayTitle>$0</GrayTitle>
                    ) : (
                      <BlueTitle>${plan.price}</BlueTitle>
                    )}
                  </span>
                  {plan.price > 0 && (
                    <span className="text-sm text-white/30">/mo</span>
                  )}
                </div>
                <p className="mb-6 text-xs text-white/25">
                  {plan.price === 0 ? "Always free" : "Only billed monthly"}
                </p>

                {/* Feature list */}
                <div className="mb-8 space-y-3 border-t border-white/6 pt-6">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-center gap-2.5">
                      <div
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded-full",
                          plan.featured ? "bg-blue-500/15" : "bg-white/8"
                        )}
                      >
                        <Check
                          className={cn(
                            "h-2.5 w-2.5",
                            plan.featured ? "text-blue-400" : "text-white/50"
                          )}
                        />
                      </div>
                      <span className="text-xs text-white/55">{f}</span>
                    </div>
                  ))}
                </div>

                {/* CTA button */}
                <div className="mt-auto">
                  {isActive ? (
                    <Button
                      disabled
                      className="w-full rounded-full text-sm font-semibold opacity-50 cursor-not-allowed border border-white/10 bg-transparent text-white/60"
                      variant="ghost"
                    >
                      ✓ Current plan
                    </Button>
                  ) : plan.price === 0 ? (
                    isSignedIn ? (
                      <Button
                        disabled
                        className="w-full rounded-full text-sm font-semibold opacity-50 cursor-not-allowed border border-white/10 bg-transparent text-white/60"
                        variant="ghost"
                      >
                        Default plan
                      </Button>
                    ) : (
                      <SignInButton mode="modal">
                        <Button
                          className="w-full rounded-full text-sm font-semibold border border-white/10 bg-transparent text-white/60 hover:bg-white/6 hover:text-white/90"
                          variant="ghost"
                        >
                          Get started free
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Button>
                      </SignInButton>
                    )
                  ) : isSignedIn ? (
                    <CheckoutButton
                      planId={plan.planId}
                      planPeriod="month"
                      checkoutProps={{
                        appearance: {
                          elements: {
                            drawerRoot: {
                              zIndex: 2000,
                            },
                          },
                        },
                      }}
                    >
                      <Button
                        className={cn(
                          "w-full rounded-full text-sm font-semibold transition-all",
                          plan.featured
                            ? "bg-blue-500 text-white hover:bg-blue-400 active:scale-95"
                            : "border border-white/10 bg-transparent text-white/60 hover:bg-white/6 hover:text-white/90"
                        )}
                        variant="ghost"
                      >
                        {isDowngrade ? "Downgrade" : "Get started"}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </CheckoutButton>
                  ) : (
                    <SignInButton mode="modal">
                      <Button
                        className={cn(
                          "w-full rounded-full text-sm font-semibold transition-all",
                          plan.featured
                            ? "bg-blue-500 text-white hover:bg-blue-400 active:scale-95"
                            : "border border-white/10 bg-transparent text-white/60 hover:bg-white/6 hover:text-white/90"
                        )}
                        variant="ghost"
                      >
                        Get started
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </SignInButton>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

        {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="relative mx-auto mb-32 max-w-5xl overflow-hidden rounded-2xl border border-white/8 px-10 py-24 text-center">
        <HoleBackground
          strokeColor="rgba(255,255,255,0.05)" // blur
          numberOfLines={36}
          numberOfDiscs={36}
          particleRGBColor={[147, 197, 253]}
          className="absolute inset-0 h-full w-full"
          style={{
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.4) 50%, transparent 100%)",
          }}
        />

        <SectionHeading gray="Start building," blue="for free." />

        <p className="mb-8 text-sm leading-relaxed text-white/40">
          Get 10 free generations on sign up. No credit card required.
          <br />
          Upgrade when you&apos;re ready.
        </p>

        <SignInButton mode="modal">
          <Button
            size="lg"
            className="relative h-11 rounded-full bg-white px-8"
          >
            Get started free
            <ChevronRight className="h-4 w-4" />
          </Button>
        </SignInButton>
      </section>

      <footer className="relative z-10 border-t border-white/7 py-12 mx-auto px-6 flex flex-wrap items-center justify-center text-stone-400">
        Made with ❤️ by Aditya Sharma
      </footer>

      

    </main>
    
  );
}
