"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";

import { trackMahadevDownload } from "@/lib/track-download";

interface TrackedDownloadLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  source?: string;
  children: ReactNode;
}

export function TrackedDownloadLink({
  source = "website",
  onClick,
  children,
  ...props
}: TrackedDownloadLinkProps) {
  return (
    <a
      {...props}
      onClick={(event) => {
        trackMahadevDownload(source);
        onClick?.(event);
      }}
    >
      {children}
    </a>
  );
}
