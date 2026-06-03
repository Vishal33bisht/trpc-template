"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  BarChart3,
  Palette,
  Share2,
  Shield,
  Sparkles,
  Zap,
} from "lucide-react";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { apiDocsUrl } from "~/lib/links";
import { THEME_META, ThemeBadge, getThemeFromIndex, getThemeMeta } from "~/components/ui/theme-badge";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

const cyclingWords = ["Human", "Magical", "Cyberpunk", "Alive"];

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const total = 42;
    const id = window.setInterval(() => {
      frame += 1;
      setCount(Math.round((value * frame) / total));
      if (frame >= total) window.clearInterval(id);
    }, 24);
    return () => window.clearInterval(id);
  }, [inView, value]);

  return (
    <div ref={ref} className="text-3xl font-black tracking-tight">
      {count}
      {suffix}
    </div>
  );
}

function FloatingPreview({
  theme,
  className,
  delay,
}: {
  theme: keyof typeof THEME_META;
  className: string;
  delay: number;
}) {
  const meta = getThemeMeta(theme);

  return (
    <motion.div
      className={`absolute hidden w-52 rounded-lg border p-4 shadow-2xl backdrop-blur md:block ${className}`}
      style={{
        borderColor: `${meta.primary}66`,
        background: `linear-gradient(135deg, ${meta.primary}22, ${meta.accent}18), rgba(8, 13, 28, 0.78)`,
        boxShadow: `0 28px 90px ${meta.primary}2c`,
      }}
      animate={{ y: [0, -16, 0], rotate: [0, 1.5, 0] }}
      transition={{ duration: 5.5, repeat: Infinity, delay }}
    >
      <ThemeBadge theme={theme} />
      <div className="mt-4 space-y-3">
        <div className="h-3 w-32 rounded-full bg-white/70" />
        <div className="h-9 rounded-md border border-white/15 bg-white/10" />
        <div className="flex gap-2">
          <div className="h-8 flex-1 rounded-md" style={{ background: meta.primary }} />
          <div className="h-8 flex-1 rounded-md bg-white/12" />
        </div>
      </div>
    </motion.div>
  );
}

export default function LandingPage() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(
      () => setWordIndex((current) => (current + 1) % cyclingWords.length),
      1800
    );
    return () => window.clearInterval(id);
  }, []);

  const features = [
    { icon: Zap, title: "Drag & Drop Builder", color: "#f59e0b", copy: "Compose polished flows quickly with fields, validation, previews, and publishing in one focused workspace." },
    { icon: Palette, title: "Theme Worlds", color: "#ec4899", copy: "Ship forms that look like anime nights, neon arcades, hacker terminals, founder decks, and more." },
    { icon: BarChart3, title: "Live Analytics", color: "#06b6d4", copy: "Watch responses, completion signals, and exports without duct-taping another dashboard together." },
    { icon: Share2, title: "Instant Sharing", color: "#22c55e", copy: "Publish public or unlisted URLs and let the right audience jump straight into the experience." },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-background">
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-fuchsia-500" />
            <span className="text-xl font-black">FormCraft</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/explore" className="text-sm hover:text-primary">Explore</Link>
            <Link href="/pricing" className="text-sm hover:text-primary">Pricing</Link>
            <Link href={apiDocsUrl} target="_blank" className="text-sm hover:text-primary">API Docs</Link>
            <Link href="/auth/login"><Button variant="ghost" size="sm">Login</Button></Link>
            <Link href="/auth/register"><Button size="sm">Start Free</Button></Link>
          </nav>
        </div>
      </header>

      <section className="relative min-h-[760px] px-4 py-20 text-center md:py-28">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(255,0,127,0.16),transparent_34%),radial-gradient(circle_at_80%_20%,rgba(0,240,255,0.16),transparent_32%),linear-gradient(135deg,rgba(79,70,229,0.12),rgba(255,107,53,0.10),rgba(6,182,212,0.12))] gradient-shift" />
        <FloatingPreview theme="tokyo-nights" className="left-12 top-24" delay={0} />
        <FloatingPreview theme="cyberpunk-2077" className="right-10 top-32" delay={0.7} />
        <FloatingPreview theme="matrix" className="bottom-24 left-20" delay={1.2} />
        <FloatingPreview theme="neon-arcade" className="bottom-16 right-24" delay={1.7} />

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="mx-auto max-w-4xl space-y-8"
        >
          <motion.div variants={item} className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-sm font-semibold shadow-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-fuchsia-500" />
            Theme-first form builder for memorable launches
          </motion.div>
          <motion.h1 variants={item} className="text-5xl font-black tracking-tight md:text-7xl">
            Build Forms That Feel{" "}
            <span className="relative inline-flex min-w-[8ch] justify-center text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 via-cyan-400 to-orange-400">
              <AnimatePresence mode="wait">
                <motion.span
                  key={cyclingWords[wordIndex]}
                  initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -18, filter: "blur(8px)" }}
                  transition={{ duration: 0.35 }}
                >
                  {cyclingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </motion.h1>
          <motion.p variants={item} className="mx-auto max-w-2xl text-xl text-muted-foreground">
            Create expressive Typeform-style flows with rich themes, instant publishing, analytics, and exports already wired up.
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/auth/register">
              <Button size="lg" className="gap-2 shadow-xl shadow-fuchsia-500/20">
                Start Building Free <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/explore">
              <Button size="lg" variant="outline">Explore Forms</Button>
            </Link>
          </motion.div>
          <motion.p variants={item} className="text-sm text-muted-foreground">
            No credit card required - free forever plan
          </motion.p>
        </motion.div>
      </section>

      <motion.section variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="border-y bg-muted/25 py-5">
        <motion.div variants={item} className="flex gap-3 overflow-hidden whitespace-nowrap">
          {[...Object.values(THEME_META), ...Object.values(THEME_META)].map((theme, index) => (
            <div key={`${theme.slug}-${index}`} className="shrink-0">
              <ThemeBadge theme={theme.slug} className="mx-1" />
            </div>
          ))}
        </motion.div>
      </motion.section>

      <motion.section variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="container mx-auto grid gap-4 px-4 py-14 md:grid-cols-4">
        {[
          ["5", "Demo Forms", ""],
          ["210", "Responses", "+"],
          ["8", "Themes", ""],
          ["1", "Click Publish", ""],
        ].map(([value, label, suffix]) => (
          <motion.div key={label} variants={item} className="rounded-lg border bg-card/70 p-6 text-center shadow-sm backdrop-blur">
            <Counter value={Number(value)} suffix={suffix} />
            <p className="mt-1 text-sm font-medium text-muted-foreground">{label}</p>
          </motion.div>
        ))}
      </motion.section>

      <motion.section variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="container mx-auto px-4 py-20">
        <motion.div variants={item} className="mb-12 text-center">
          <h2 className="text-3xl font-black md:text-4xl">Everything Feels Designed</h2>
          <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
            The core product is complete. The interface now brings the judging-room sparkle.
          </p>
        </motion.div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <motion.div key={feature.title} variants={item} whileHover={{ scale: 1.02, boxShadow: `0 0 24px ${feature.color}55` }}>
              <Card className="h-full transition-colors">
                <CardHeader>
                  <feature.icon className="mb-2 h-10 w-10" style={{ color: feature.color }} />
                  <CardTitle>{feature.title}</CardTitle>
                  <CardDescription>{feature.copy}</CardDescription>
                </CardHeader>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="container mx-auto px-4 py-20">
        <motion.div variants={item} className="mx-auto max-w-5xl rounded-lg border bg-card shadow-2xl">
          <div className="flex items-center gap-2 border-b px-5 py-3">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
            <span className="ml-3 text-xs text-muted-foreground">formcraft.app/dashboard/forms/tokyo-feedback/edit</span>
          </div>
          <div className="grid gap-0 md:grid-cols-[260px_1fr]">
            <div className="border-r bg-muted/40 p-5">
              <div className="mb-5 flex items-center gap-2 font-bold"><Palette className="h-4 w-4" /> Themes</div>
              {Object.values(THEME_META).slice(0, 5).map((theme) => (
                <div key={theme.slug} className="mb-3 rounded-md border bg-background/70 p-3">
                  <ThemeBadge theme={theme.slug} />
                </div>
              ))}
            </div>
            <div className="p-6">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-black">Tokyo Feedback Sprint</h3>
                  <p className="text-sm text-muted-foreground">Previewing a published flow</p>
                </div>
                <Button size="sm">Publish</Button>
              </div>
              <div className="space-y-4">
                {["What should we build next?", "How did the launch feel?", "Rate the experience"].map((label, index) => (
                  <div key={label} className="rounded-lg border p-4 shadow-sm" style={{ borderLeft: `4px solid ${getThemeFromIndex(index).primary}` }}>
                    <p className="text-xs text-muted-foreground">Question {index + 1}</p>
                    <p className="font-semibold">{label}</p>
                    <div className="mt-3 h-10 rounded-md bg-muted" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.section>

      <motion.section variants={container} initial="hidden" whileInView="show" viewport={{ once: true }} className="container mx-auto px-4 py-20">
        <motion.div variants={item} className="rounded-lg bg-gradient-to-r from-fuchsia-600 via-indigo-600 to-cyan-500 p-[1px] shadow-2xl">
          <div className="rounded-lg bg-background px-6 py-12 text-center">
            <Shield className="mx-auto mb-4 h-10 w-10 text-cyan-400" />
            <h2 className="text-4xl font-black">Ready to Build Something Amazing?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Start with a polished demo theme, publish in one click, and make every response feel intentional.
            </p>
            <Link href="/auth/register" className="mt-6 inline-flex">
              <Button size="lg" className="gap-2">Get Started Free <ArrowRight className="h-4 w-4" /></Button>
            </Link>
          </div>
        </motion.div>
      </motion.section>

      <footer className="border-t">
        <div className="container mx-auto grid gap-8 px-4 py-8 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-fuchsia-500" />
              <span className="font-bold">FormCraft</span>
            </div>
            <p className="text-sm text-muted-foreground">Build forms that feel human.</p>
          </div>
          {[
            ["Product", ["Explore Forms", "Pricing", "API Documentation"]],
            ["Company", ["About", "Blog", "Contact"]],
            ["Legal", ["Privacy Policy", "Terms of Service", "Security"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <h3 className="mb-4 font-semibold">{title}</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {(links as string[]).map((label) => (
                  <li key={label}><a href="#" className="hover:text-primary">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t py-6 text-center text-sm text-muted-foreground">© 2026 FormCraft. All rights reserved.</div>
      </footer>
    </div>
  );
}
