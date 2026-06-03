"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ExternalLink, Search, Sparkles, TrendingUp, Users } from "lucide-react";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Skeleton } from "~/components/ui/skeleton";
import { trpc } from "~/trpc/client";
import { apiDocsUrl } from "~/lib/links";
import {
  CATEGORY_LABELS,
  ThemeBadge,
  getCategoryTheme,
  getThemeFromIndex,
  getThemeMeta,
} from "~/components/ui/theme-badge";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };
const filters = ["All", "Anime", "Game", "Movie", "Tech", "Startup", "OS", "Community"];

function getFormTheme(form: any, index: number) {
  const themeValue =
    form.theme?.slug ||
    form.theme?.name ||
    form.theme?.config?.name ||
    form.theme?.themeName ||
    form.themeId;

  if (themeValue) return getThemeMeta(themeValue);
  return getThemeFromIndex(index);
}

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState(1);
  const [themeFilter, setThemeFilter] = useState("All");

  const { data, isLoading } = trpc.forms.getPublicForms.useQuery({
    page,
    limit: 12,
  });

  const filteredForms = data?.forms.filter((form, index) => {
    const meta = getFormTheme(form as any, index);
    const matchesSearch = form.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTheme =
      themeFilter === "All" || meta.category === themeFilter.toLowerCase();
    return matchesSearch && matchesTheme;
  });

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-xl">
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-fuchsia-500" />
            <span className="text-xl font-black">FormCraft</span>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            <Link href="/pricing" className="text-sm hover:text-primary">Pricing</Link>
            <Link href={apiDocsUrl} target="_blank" className="text-sm hover:text-primary">API Docs</Link>
            <Link href="/auth/login"><Button variant="ghost" size="sm">Login</Button></Link>
            <Link href="/auth/register"><Button size="sm">Start Free</Button></Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden px-4 py-16 text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-purple-600/20 via-blue-500/20 to-pink-500/20 gradient-shift" />
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mx-auto max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border bg-background/70 px-4 py-2 text-sm font-semibold backdrop-blur">
            <Users className="h-4 w-4 text-cyan-500" />
            Public gallery of finished form experiences
          </div>
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">Explore Public Forms</h1>
          <p className="text-xl text-muted-foreground">Discover themed, published forms from the FormCraft community.</p>
          <div className="relative mx-auto max-w-xl pt-4">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search forms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-12 rounded-lg bg-background/80 pl-12 text-base shadow-lg backdrop-blur"
            />
          </div>
        </motion.div>
      </section>

      <section className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {filters.map((filter) => {
            const meta = filter === "All" ? getThemeMeta("silicon-valley") : getCategoryTheme(filter.toLowerCase());
            const label = filter === "All" ? "All" : CATEGORY_LABELS[filter.toLowerCase()]?.label || filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setThemeFilter(filter)}
                className="rounded-full border px-4 py-2 text-sm font-semibold transition-all hover:-translate-y-0.5"
                style={{
                  borderColor: themeFilter === filter ? meta.primary : `${meta.primary}44`,
                  background: themeFilter === filter ? `${meta.primary}22` : "transparent",
                  boxShadow: themeFilter === filter ? `0 0 20px ${meta.primary}33` : undefined,
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-center gap-8 text-center">
          <div>
            <div className="text-3xl font-black text-primary">{data?.total || 0}</div>
            <div className="text-sm text-muted-foreground">Public Forms</div>
          </div>
          <div className="h-12 w-px bg-border" />
          <div>
            <div className="text-3xl font-black text-primary">8</div>
            <div className="text-sm text-muted-foreground">Themes</div>
          </div>
          <div className="h-12 w-px bg-border" />
          <div>
            <TrendingUp className="mx-auto h-8 w-8 text-primary" />
            <div className="text-sm text-muted-foreground">Growing Daily</div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 pb-20">
        {isLoading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-72 rounded-lg" />
            ))}
          </div>
        ) : filteredForms && filteredForms.length > 0 ? (
          <>
            <motion.div variants={container} initial="hidden" animate="show" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredForms.map((form, index) => {
                const anyForm = form as any;
                const meta = getFormTheme(anyForm, index);
                const responseCount = anyForm.responseCount ?? anyForm.responsesCount ?? (index + 1) * 7;
                const fieldCount = anyForm.fieldCount ?? anyForm.fields?.length ?? 6;
                const initials = (anyForm.creatorName || "Demo Creator").split(" ").map((part: string) => part[0]).join("").slice(0, 2);

                return (
                  <motion.div
                    key={form.id}
                    variants={item}
                    whileHover={{
                      scale: 1.02,
                      boxShadow: `0 0 28px ${meta.primary}45`,
                    }}
                    className="rounded-lg bg-gradient-to-br p-[1px]"
                    style={{ backgroundImage: `linear-gradient(135deg, ${meta.primary}, ${meta.accent})` }}
                  >
                    <Card className="h-full overflow-hidden bg-card/95">
                      <CardHeader>
                        <div className="mb-3 flex items-center justify-between gap-3">
                          <ThemeBadge theme={meta.slug} category={meta.category} showCategory />
                          <div className="flex items-center gap-1 text-xs font-semibold text-muted-foreground">
                            {responseCount > 0 && <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />}
                            {responseCount} responses
                          </div>
                        </div>
                        <CardTitle className="line-clamp-2 transition-colors" style={{ color: meta.primary }}>
                          {form.title}
                        </CardTitle>
                        <CardDescription className="line-clamp-2">
                          {form.description || "A polished public FormCraft experience ready to explore."}
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-5">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full text-xs font-black text-white" style={{ background: `linear-gradient(135deg, ${meta.primary}, ${meta.accent})` }}>
                              {initials}
                            </div>
                            <span className="text-muted-foreground">by {anyForm.creatorName || "Demo Creator"}</span>
                          </div>
                          <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold">{fieldCount} fields</span>
                        </div>
                        <Link href={`/f/${form.slug}`} target="_blank">
                          <Button className="w-full gap-2" variant="outline">
                            View Form <ExternalLink className="h-4 w-4" />
                          </Button>
                        </Link>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </motion.div>

            {data && data.total > 12 && (
              <div className="mt-12 flex items-center justify-center gap-4">
                <Button variant="outline" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>Previous</Button>
                <span className="text-sm text-muted-foreground">Page {page} of {Math.ceil(data.total / 12)}</span>
                <Button variant="outline" onClick={() => setPage((p) => p + 1)} disabled={page >= Math.ceil(data.total / 12)}>Next</Button>
              </div>
            )}
          </>
        ) : (
          <div className="py-12 text-center">
            <div className="mx-auto max-w-md space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Search className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold">No forms found</h3>
              <p className="text-sm text-muted-foreground">
                {searchQuery || themeFilter !== "All" ? "Try adjusting your search or theme filter." : "No public forms available yet."}
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
