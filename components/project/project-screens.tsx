import { BrowserFrame } from "@/components/ui/browser-frame";
import { ContentSection } from "@/components/ui/content-section";
import { PhoneFrame } from "@/components/ui/phone-frame";

interface Shot {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

interface ProjectScreensProps {
  label?: string;
  title?: string;
  intro?: string;
  desktop: Shot & { url?: string };
  mobile: Shot;
}

/** Desktop screenshot next to the same view on a phone. */
export function ProjectScreens({
  label,
  title,
  intro,
  desktop,
  mobile,
}: ProjectScreensProps) {
  return (
    <ContentSection label={label} title={title} intro={intro}>
      <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-[1fr_280px]">
        <div className="space-y-3">
          <BrowserFrame
            src={desktop.src}
            alt={desktop.alt}
            width={desktop.width}
            height={desktop.height}
            url={desktop.url}
            sizes="(max-width: 1024px) 100vw, 1100px"
          />
          {desktop.caption && (
            <p className="font-mono text-xs text-muted">{desktop.caption}</p>
          )}
        </div>
        <div className="space-y-3">
          <PhoneFrame
            src={mobile.src}
            alt={mobile.alt}
            width={mobile.width}
            height={mobile.height}
          />
          {mobile.caption && (
            <p className="text-center font-mono text-xs text-muted">
              {mobile.caption}
            </p>
          )}
        </div>
      </div>
    </ContentSection>
  );
}
