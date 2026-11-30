import Image from "next/image";
import { cn } from "@/lib/cn";

interface BrowserFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Shown in the address bar, e.g. "chat.example.com/lounge". */
  url?: string;
  /** Load eagerly with high priority (for above-the-fold screenshots). */
  eager?: boolean;
  sizes?: string;
  className?: string;
}

/**
 * Screenshot inside a minimal browser window: traffic lights, an address bar
 * and a hairline border. Keeps the image's aspect ratio.
 */
export function BrowserFrame({
  src,
  alt,
  width,
  height,
  url,
  eager = false,
  sizes = "(max-width: 1200px) 100vw, 1200px",
  className,
}: BrowserFrameProps) {
  return (
    <figure
      className={cn(
        "overflow-hidden border border-border bg-surface shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      <div className="flex items-center gap-4 border-b border-border px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
        </div>
        {url && (
          <div className="min-w-0 flex-1">
            <p className="mx-auto max-w-md truncate border border-border bg-background px-3 py-1 text-center font-mono text-xs text-muted">
              {url}
            </p>
          </div>
        )}
      </div>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        className="block h-auto w-full"
      />
    </figure>
  );
}
