"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { formatDate } from "~/lib/utils";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import {
  MoreVertical,
  Edit,
  Eye,
  Copy,
  Trash2,
  ExternalLink,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import { ThemeBadge, getThemeFromIndex, getThemeMeta } from "~/components/ui/theme-badge";

interface FormCardProps {
  form: {
    id: string;
    title: string;
    description: string | null;
    slug: string;
    status: "draft" | "published" | "archived";
    visibility: "public" | "unlisted";
    createdAt: Date | string | null;
    theme?: any;
  };
  responseCount?: number;
  index?: number;
  onEdit: (formId: string) => void;
  onDelete: (formId: string) => void;
  onClone: (formId: string) => void;
  onTogglePublish: (formId: string, currentStatus: string) => void;
}

export function FormCard({
  form,
  responseCount = 0,
  index = 0,
  onEdit,
  onDelete,
  onClone,
  onTogglePublish,
}: FormCardProps) {
  const themeValue =
    form.theme?.slug ||
    form.theme?.name ||
    form.theme?.config?.name ||
    form.theme?.themeName;
  const theme = themeValue ? getThemeMeta(themeValue) : getThemeFromIndex(index);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06 }}
      whileHover={{
        scale: 1.02,
        boxShadow: `0 0 24px ${theme.primary}42`,
      }}
      className="h-full rounded-lg"
    >
    <Card className="h-full overflow-hidden transition-shadow">
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${theme.primary}, ${theme.accent})` }} />
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-1 flex-1">
            <div className="mb-2 flex items-center gap-2">
              <ThemeBadge theme={theme.slug} />
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                <span
                  className={`h-2 w-2 rounded-full ${form.status === "published" ? "animate-pulse bg-green-500" : "bg-muted-foreground/50"}`}
                />
                {form.status}
              </span>
            </div>
            <CardTitle className="line-clamp-1">{form.title}</CardTitle>
            <CardDescription className="line-clamp-2">
              {form.description || "No description"}
            </CardDescription>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(form.id)}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/dashboard/forms/${form.id}/responses`}>
                  <Eye className="mr-2 h-4 w-4" />
                  View Responses
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href={`/dashboard/forms/${form.id}/analytics`}>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Analytics
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onTogglePublish(form.id, form.status)}
              >
                <ExternalLink className="mr-2 h-4 w-4" />
                {form.status === "published" ? "Unpublish" : "Publish"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onClone(form.id)}>
                <Copy className="mr-2 h-4 w-4" />
                Clone
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onDelete(form.id)}
                className="text-destructive"
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <Badge
              variant={
                form.status === "published"
                  ? "default"
                  : form.status === "draft"
                  ? "secondary"
                  : "outline"
              }
            >
              {form.status}
            </Badge>
            <Badge variant="outline">{form.visibility}</Badge>
          </div>
          <div className="text-right">
            <div className="text-lg font-black leading-none" style={{ color: theme.primary }}>
              {responseCount}
            </div>
            <div className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3 text-green-500" />
              responses
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
          <span>Created {formatDate(form.createdAt)}</span>
          {form.status === "published" && (
            <Link
              href={`/f/${form.slug}`}
              target="_blank"
              className="text-primary hover:underline flex items-center gap-1"
            >
              View form <ExternalLink className="h-3 w-3" />
            </Link>
          )}
        </div>
      </CardContent>
    </Card>
    </motion.div>
  );
}
