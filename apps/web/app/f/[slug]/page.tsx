"use client";

import { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import confetti from "canvas-confetti";
import type { CSSProperties } from "react";
import { Sparkles, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "~/components/ui/alert";
import { trpc } from "~/trpc/client";
import { FormRenderer } from "~/components/forms/form-renderer";
import { Skeleton } from "~/components/ui/skeleton";
import { toast } from "sonner";
import { THEME_META, ThemeBadge, getThemeMeta } from "~/components/ui/theme-badge";

type ThemeConfig = {
  name?: string;
  primaryColor?: string;
  backgroundColor?: string;
  cardColor?: string;
  textColor?: string;
  accentColor?: string;
  fontFamily?: string;
};

export default function PublicFormPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [respondentEmail, setRespondentEmail] = useState("");

  const { data: formData, isLoading, error } = trpc.forms.getBySlug.useQuery({ slug });

  const submitResponseMutation = trpc.responses.submit.useMutation({
    onSuccess: () => {
      setIsSubmitted(true);
      toast.success("Response submitted successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Failed to submit response");
    },
  });

  useEffect(() => {
    if (!isSubmitted) return;
    confetti({
      particleCount: 140,
      spread: 78,
      origin: { y: 0.62 },
      colors: ["#ff00ff", "#00ffff", "#fcee09", "#7aa2f7"],
    });
  }, [isSubmitted]);

  const handleSubmit = async (answers: Array<{ fieldId: string; value: any }>) => {
    if (!formData?.form) return;

    await submitResponseMutation.mutateAsync({
      formId: formData.form.id,
      answers,
      respondentEmail: respondentEmail || undefined,
    });
  };

  const theme = formData?.form.theme as any;
  const themeConfig = useMemo<ThemeConfig>(() => {
    const config = theme?.config || (!theme?.themeId ? theme : null) || {};
    const meta = getThemeMeta(config.name || config.slug || config.theme || "silicon-valley");
    return {
      name: config.name || meta.name,
      primaryColor: config.primaryColor || meta.primary,
      backgroundColor: config.backgroundColor || "#08111f",
      cardColor: config.cardColor || "rgba(255,255,255,0.9)",
      textColor: config.textColor || "#0f172a",
      accentColor: config.accentColor || meta.accent,
      fontFamily: config.fontFamily || "inherit",
    };
  }, [theme]);

  const themeStyle = {
    "--form-primary": themeConfig.primaryColor,
    "--form-accent": themeConfig.accentColor,
    "--form-card": themeConfig.cardColor,
    "--form-page-text": "#f8fafc",
    "--form-card-text": "#0f172a",
    "--form-card-muted": "#475569",
    "--form-button-text": "#ffffff",
    color: "#f8fafc",
    fontFamily: themeConfig.fontFamily,
  } as CSSProperties;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b">
          <div className="container mx-auto px-4 py-4">
            <Skeleton className="h-8 w-32" />
          </div>
        </header>
        <main className="container mx-auto px-4 py-12 max-w-3xl">
          <div className="space-y-6">
            <Skeleton className="h-12 w-2/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-96 w-full" />
          </div>
        </main>
      </div>
    );
  }

  if (error || !formData) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-destructive/10">
              <AlertCircle className="h-6 w-6 text-destructive" />
            </div>
            <CardTitle className="text-center">Form Not Found</CardTitle>
            <CardDescription className="text-center">
              {error?.message || "This form doesn't exist or is not available"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/explore">
              <Button className="w-full">Explore Other Forms</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { form, fields } = formData;

  // Success state
  if (isSubmitted) {
    return (
      <div className="gradient-shift flex min-h-screen items-center justify-center px-4" style={{
        ...themeStyle,
        background: `linear-gradient(135deg, ${themeConfig.backgroundColor}, ${themeConfig.primaryColor}22, ${themeConfig.accentColor}22)`,
        backgroundSize: "220% 220%",
      }}>
        <motion.div initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
        <Card className="w-full max-w-md border-white/25 bg-white/90 shadow-2xl backdrop-blur">
          <CardHeader>
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-500/10">
              <CheckCircle2 className="h-6 w-6 text-green-500" />
            </div>
            <CardTitle className="text-center">Thank You!</CardTitle>
            <CardDescription className="text-center">
              Your response has been submitted successfully.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-center text-sm text-muted-foreground">
              We appreciate you taking the time to fill out{" "}
              <strong>{form.title}</strong>.
            </p>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => {
                  setIsSubmitted(false);
                  setRespondentEmail("");
                }}
              >
                Submit Another Response
              </Button>
              <Link href="/explore" className="flex-1">
                <Button className="w-full">Explore More Forms</Button>
              </Link>
            </div>
            <div className="text-center pt-4 border-t">
              <p className="text-xs text-muted-foreground">
                Powered by{" "}
                <Link href="/" className="text-primary hover:underline">
                  FormCraft
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
        </motion.div>
      </div>
    );
  }

  const themeSlug =
    Object.values(THEME_META).find((meta) => meta.name === themeConfig.name)?.slug ||
    "silicon-valley";

  return (
    <div
      className="gradient-shift themed-form-surface min-h-screen"
      style={{
        ...themeStyle,
        background: `linear-gradient(135deg, ${themeConfig.backgroundColor}, ${themeConfig.primaryColor}18, ${themeConfig.accentColor}20)`,
        backgroundSize: "220% 220%",
      }}
    >
      <header className="sticky top-0 z-10 border-b border-white/15 bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <Sparkles className="h-6 w-6" style={{ color: themeConfig.primaryColor }} />
            <span className="text-xl font-bold">FormCraft</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-3xl">
        <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="mb-8 space-y-3">
          <ThemeBadge theme={themeSlug} className="bg-white/75" />
          <h1 className="text-4xl font-black tracking-tight md:text-5xl">{form.title}</h1>
          {form.description && <p className="text-lg opacity-75">{form.description}</p>}
        </motion.div>

        <Card className="themed-form-card mb-8 border-white/30 bg-white/85 shadow-xl backdrop-blur">
          <CardContent className="pt-6">
            <div className="space-y-2">
              <Label htmlFor="respondentEmail">
                Email (optional)
              </Label>
              <Input
                id="respondentEmail"
                type="email"
                placeholder="your@email.com"
                value={respondentEmail}
                onChange={(e) => setRespondentEmail(e.target.value)}
              />
              <p className="text-sm text-muted-foreground">
                We&apos;ll send you a confirmation and updates if provided.
              </p>
            </div>
          </CardContent>
        </Card>

        {form.expiresAt && new Date(form.expiresAt) < new Date() && (
          <Alert variant="destructive" className="mb-6">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Form Expired</AlertTitle>
            <AlertDescription>
              This form is no longer accepting responses.
            </AlertDescription>
          </Alert>
        )}

        <motion.div initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}>
          <FormRenderer
            fields={fields}
            onSubmit={handleSubmit}
            isSubmitting={submitResponseMutation.isPending}
            theme={themeConfig}
          />
        </motion.div>

        <div className="mt-12 border-t border-white/25 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            This form is powered by{" "}
            <Link href="/" className="text-primary hover:underline">
              FormCraft
            </Link>
            . Create your own beautiful forms for free.
          </p>
        </div>
      </main>
    </div>
  );
}
