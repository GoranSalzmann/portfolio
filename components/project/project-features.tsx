import { ContentSection } from "@/components/ui/content-section";
import { FeatureGrid } from "@/components/ui/feature-grid";
import { StatGrid } from "@/components/ui/stat-grid";

interface Feature {
  title: string;
  description: string;
}

interface Stat {
  label: string;
  value: string;
}

interface ProjectFeaturesProps {
  title?: string;
  features: Feature[];
  stats: Stat[];
}

export function ProjectFeatures({
  title = "Technische Umsetzung",
  features,
  stats,
}: ProjectFeaturesProps) {
  return (
    <ContentSection
      variant="surface"
      title={title}
      containerClassName="max-w-[800px] xl:max-w-[90rem]"
    >
      <FeatureGrid features={features} />
      <StatGrid stats={stats} />
    </ContentSection>
  );
}
