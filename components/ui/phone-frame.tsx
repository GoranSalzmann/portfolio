import Image from "next/image";
import { cn } from "@/lib/cn";

interface PhoneFrameProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

/** Screenshot of a mobile view inside a simple phone outline. */
export function PhoneFrame({
  src,
  alt,
  width,
  height,
  className,
}: PhoneFrameProps) {
  return (
    <figure
      className={cn(
        "relative mx-auto w-full max-w-[280px] rounded-[2.25rem] border border-border bg-surface p-2.5 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-4 z-10 h-1.5 w-16 -translate-x-1/2 rounded-full bg-border"
      />
      <div className="overflow-hidden rounded-[1.75rem] border border-border">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes="280px"
          className="block h-auto w-full"
        />
      </div>
    </figure>
  );
}
