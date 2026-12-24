"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false);

  const onShare = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={onShare}
      className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-full border border-[#141311]/20 hover:border-[#141311] text-xs uppercase tracking-[0.2em] text-[#141311] transition-colors cursor-pointer"
    >
      <Share2 className="w-3.5 h-3.5" />
      <span>{copied ? "Link Copied" : "Share Story"}</span>
    </button>
  );
}
