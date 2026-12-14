"use client";

import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";

export type LearnMoreProps = {
  children: ReactNode;
  href: string;
  className?: string;
};

/**
 * Geste 19 · Learn more hover — la flèche avance, le soulignement grandit
 * depuis la gauche. Le lien de lecture approfondie de la famille.
 */
export function LearnMore({ children, href, className }: LearnMoreProps) {
  return (
    <a href={href} className={cn("tv-learn-more text-sm font-medium text-accent hover:text-accent", className)}>
      <span>{children}</span>
      <ArrowRight className="tv-learn-more-arrow size-3.5" aria-hidden />
      <span className="tv-learn-more-underline" aria-hidden />
    </a>
  );
}
