import type { UpdateTabLink } from "@/lib/supabase/types";

/** Ordered exam tabs — route segment, dictionary key, and matching update.tab_link value. */
export const examTabs: Array<{ tabLink: UpdateTabLink; segment: string }> = [
  { tabLink: "overview", segment: "" },
  { tabLink: "apply", segment: "apply" },
  { tabLink: "syllabus", segment: "syllabus" },
  { tabLink: "pattern", segment: "exam-pattern" },
  { tabLink: "cutoff", segment: "cutoff" },
  { tabLink: "admit_card", segment: "admit-card" },
  { tabLink: "result", segment: "result" },
];

export function tabLinkToSegment(tabLink: UpdateTabLink): string {
  return examTabs.find((t) => t.tabLink === tabLink)?.segment ?? "";
}

export function examTabPath(cycleId: string, tabLink: UpdateTabLink): string {
  const segment = tabLinkToSegment(tabLink);
  return segment ? `/exam/${cycleId}/${segment}` : `/exam/${cycleId}`;
}
