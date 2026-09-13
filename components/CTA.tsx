"use client";

import type { ReactNode } from "react";
import { track, type SLEvent } from "@/lib/analytics";

export default function CTA({
  href,
  event,
  external = false,
  className,
  children,
}: {
  href: string;
  event: SLEvent;
  external?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const rel = external ? "noopener noreferrer" : undefined;
  const target = external ? "_blank" : undefined;
  return (
    <a
      href={href}
      className={className}
      rel={rel}
      target={target}
      onClick={() => track(event)}
    >
      {children}
    </a>
  );
}
