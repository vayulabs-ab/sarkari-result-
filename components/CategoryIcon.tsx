import {
  IconBuilding,
  IconTrain,
  IconBuildingBank,
  IconGavel,
  IconSchool,
  IconBriefcase,
  type Icon,
} from "@tabler/icons-react";

const iconMap: Record<string, Icon> = {
  building: IconBuilding, // SSC
  train: IconTrain, // Railway
  landmark: IconBuildingBank, // Banking
  gavel: IconGavel, // UPSC
  school: IconSchool, // Teaching
  briefcase: IconBriefcase, // State PSC, Other
};

/** Maps `categories.icon` DB keys to a real Tabler icon. Falls back to briefcase. */
export function CategoryIcon({
  icon,
  size = 20,
  className,
}: {
  icon: string | null | undefined;
  size?: number;
  className?: string;
}) {
  const Cmp = (icon && iconMap[icon]) || IconBriefcase;
  return <Cmp size={size} className={className} stroke={1.75} />;
}
