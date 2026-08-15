import "server-only";
import { supabase } from "@/lib/supabase/client";
import type {
  BodyRow,
  CategoryRow,
  CutoffRow,
  CycleLinkKind,
  CycleLinkRow,
  CycleWithApplicationState,
  ExamCycleRow,
  ExamCycleWithRelations,
  ExamRow,
  KeyDateRow,
  QualificationCode,
  StageRow,
  StateRow,
  UpdateKind,
  UpdateWithRelations,
} from "@/lib/supabase/types";

const cycleWithRelationsSelect = "*, exam:exams(*), body:bodies(*)";

// ---------------------------------------------------------------------------
// Home page
// ---------------------------------------------------------------------------

export async function getUpdatesFeed(limitPerKind = 15): Promise<UpdateWithRelations[]> {
  const { data, error } = await supabase
    .from("visible_updates")
    .select(`*, exam_cycle:exam_cycles(*, body:bodies(*), exam:exams(*))`)
    .order("published_at", { ascending: false })
    .limit(limitPerKind * 6);

  if (error || !data) return [];
  return data as unknown as UpdateWithRelations[];
}

export async function getTopExamCycles(limit = 12): Promise<ExamCycleWithRelations[]> {
  const { data, error } = await supabase
    .from("exam_cycles")
    .select(cycleWithRelationsSelect)
    .not("popularity_rank_14d", "is", null)
    .order("popularity_rank_14d", { ascending: true })
    .limit(limit);

  if (error || !data) return [];
  return data as unknown as ExamCycleWithRelations[];
}

export async function getBodiesByLevel(level: "central" | "state", limit = 8): Promise<BodyRow[]> {
  const { data, error } = await supabase
    .from("bodies")
    .select("*")
    .eq("level", level)
    .order("popularity_rank", { ascending: true, nullsFirst: false })
    .limit(limit);

  if (error || !data) return [];
  return data as BodyRow[];
}

// ---------------------------------------------------------------------------
// Bodies directory
// ---------------------------------------------------------------------------

export interface BodyWithCounts extends BodyRow {
  activeCount: number;
  upcomingCount: number;
}

export async function getAllBodiesWithCounts(): Promise<BodyWithCounts[]> {
  const [{ data: bodies, error: bodiesError }, { data: cycles }] =
    await Promise.all([
      supabase.from("bodies").select("*").order("popularity_rank", { ascending: true, nullsFirst: false }),
      supabase.from("cycle_application_state").select("body_slug, application_state"),
    ]);

  if (bodiesError || !bodies) return [];

  const counts = new Map<string, { active: number; upcoming: number }>();
  for (const row of cycles ?? []) {
    const key = row.body_slug as string;
    if (!key) continue;
    const entry = counts.get(key) ?? { active: 0, upcoming: 0 };
    if (row.application_state === "active") entry.active += 1;
    if (row.application_state === "upcoming") entry.upcoming += 1;
    counts.set(key, entry);
  }

  return (bodies as BodyRow[]).map((body) => ({
    ...body,
    activeCount: counts.get(body.slug)?.active ?? 0,
    upcomingCount: counts.get(body.slug)?.upcoming ?? 0,
  }));
}

export async function getBodyBySlug(slug: string): Promise<BodyRow | null> {
  const { data, error } = await supabase.from("bodies").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) return null;
  return data as BodyRow;
}

export async function getAllBodySlugs(): Promise<string[]> {
  const { data, error } = await supabase.from("bodies").select("slug");
  if (error || !data) return [];
  return data.map((r) => r.slug as string);
}

export async function getCyclesForBody(bodySlug: string): Promise<CycleWithApplicationState[]> {
  const { data, error } = await supabase
    .from("cycle_application_state")
    .select(`*, exam:exams(*), body:bodies(*)`)
    .eq("body_slug", bodySlug)
    .order("application_end", { ascending: true });

  if (error || !data) return [];
  return data as unknown as CycleWithApplicationState[];
}

// ---------------------------------------------------------------------------
// Exam cycle detail (all tabs)
// ---------------------------------------------------------------------------

export async function getExamCycleById(cycleId: string): Promise<ExamCycleWithRelations | null> {
  const { data, error } = await supabase
    .from("exam_cycles")
    .select(cycleWithRelationsSelect)
    .eq("id", cycleId)
    .maybeSingle();

  if (error || !data) return null;
  return data as unknown as ExamCycleWithRelations;
}

export async function getAllExamCycleIds(): Promise<string[]> {
  const { data, error } = await supabase.from("exam_cycles").select("id");
  if (error || !data) return [];
  return data.map((r) => r.id as string);
}

export async function getStagesForCycle(cycleId: string): Promise<StageRow[]> {
  const { data, error } = await supabase
    .from("stages")
    .select("*")
    .eq("cycle_id", cycleId)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data as StageRow[];
}

export async function getKeyDatesForCycle(cycleId: string): Promise<KeyDateRow[]> {
  const { data, error } = await supabase
    .from("key_dates")
    .select("*")
    .eq("cycle_id", cycleId)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data as KeyDateRow[];
}

export async function getVisibleUpdatesForCycle(
  cycleId: string,
  kinds?: UpdateKind[]
): Promise<UpdateWithRelations[]> {
  let query = supabase
    .from("visible_updates")
    .select(`*, exam_cycle:exam_cycles(*, body:bodies(*), exam:exams(*))`)
    .eq("cycle_id", cycleId)
    .order("published_at", { ascending: false });

  if (kinds && kinds.length > 0) {
    query = query.in("kind", kinds);
  }

  const { data, error } = await query;
  if (error || !data) return [];
  return data as unknown as UpdateWithRelations[];
}

export async function getCutoffsForCycle(cycleId: string): Promise<CutoffRow[]> {
  const { data, error } = await supabase
    .from("cutoffs")
    .select("*")
    .eq("cycle_id", cycleId)
    .order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data as CutoffRow[];
}

export async function getLinksForCycle(cycleId: string, kinds?: CycleLinkKind[]): Promise<CycleLinkRow[]> {
  let query = supabase.from("cycle_links").select("*").eq("cycle_id", cycleId);
  if (kinds && kinds.length > 0) query = query.in("kind", kinds);
  const { data, error } = await query;
  if (error || !data) return [];
  return data as CycleLinkRow[];
}

export async function getExamBySlug(examSlug: string): Promise<ExamRow | null> {
  const { data, error } = await supabase.from("exams").select("*").eq("slug", examSlug).maybeSingle();
  if (error || !data) return null;
  return data as ExamRow;
}

// ---------------------------------------------------------------------------
// Search / eligibility finder
// ---------------------------------------------------------------------------

export interface SearchFilters {
  qualification?: QualificationCode;
  age?: number;
  conductedBy?: string; // body slug
  category?: string; // category slug
}

export async function searchExamCycles(
  filters: SearchFilters
): Promise<{ active: CycleWithApplicationState[]; upcoming: CycleWithApplicationState[] }> {
  let query = supabase
    .from("cycle_application_state")
    .select(`*, exam:exams!inner(*), body:bodies(*)`);

  if (filters.qualification) {
    query = query.eq("exam.qualification_code", filters.qualification);
  }
  if (filters.category) {
    query = query.eq("exam.category_slug", filters.category);
  }
  if (filters.conductedBy) {
    query = query.eq("body_slug", filters.conductedBy);
  }
  if (filters.age != null) {
    query = query.or(`age_min.is.null,age_min.lte.${filters.age}`);
    query = query.or(`age_max.is.null,age_max.gte.${filters.age}`);
  }

  const { data, error } = await query;
  if (error || !data) return { active: [], upcoming: [] };

  const rows = data as unknown as CycleWithApplicationState[];
  const active = rows.filter((r) => r.application_state === "active");

  const now = new Date();
  const upperBound = new Date(now);
  upperBound.setMonth(upperBound.getMonth() + 6);
  const upcoming = rows.filter((r) => {
    if (r.application_state !== "upcoming" || !r.application_start) return false;
    const start = new Date(r.application_start);
    return start <= upperBound;
  });

  return { active, upcoming };
}

// ---------------------------------------------------------------------------
// Calendar
// ---------------------------------------------------------------------------

export async function getKeyDatesForMonth(year: number, month: number): Promise<
  Array<KeyDateRow & { exam_cycle: (ExamCycleRow & { body: BodyRow | null }) | null }>
> {
  const start = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = new Date(year, month, 0).getDate();
  const end = `${year}-${String(month).padStart(2, "0")}-${String(endDate).padStart(2, "0")}`;

  const { data, error } = await supabase
    .from("key_dates")
    .select(`*, exam_cycle:exam_cycles(*, body:bodies(*))`)
    .gte("date", start)
    .lte("date", end)
    .order("date", { ascending: true });

  if (error || !data) return [];
  return data as unknown as Array<KeyDateRow & { exam_cycle: (ExamCycleRow & { body: BodyRow | null }) | null }>;
}

export async function getKeyDatesForBodyMonth(
  bodySlug: string,
  year: number,
  month: number
): Promise<Array<KeyDateRow & { exam_cycle: (ExamCycleRow & { body: BodyRow | null }) | null }>> {
  const start = `${year}-${String(month).padStart(2, "0")}-01`;
  const endDate = new Date(year, month, 0).getDate();
  const end = `${year}-${String(month).padStart(2, "0")}-${String(endDate).padStart(2, "0")}`;

  const { data, error } = await supabase
    .from("key_dates")
    .select(`*, exam_cycle:exam_cycles!inner(*, body:bodies(*))`)
    .eq("exam_cycle.body_slug", bodySlug)
    .gte("date", start)
    .lte("date", end)
    .order("date", { ascending: true });

  if (error || !data) return [];
  return data as unknown as Array<KeyDateRow & { exam_cycle: (ExamCycleRow & { body: BodyRow | null }) | null }>;
}

// ---------------------------------------------------------------------------
// Category pages
// ---------------------------------------------------------------------------

export async function getCyclesByQualification(
  qualification: QualificationCode
): Promise<CycleWithApplicationState[]> {
  const { data, error } = await supabase
    .from("cycle_application_state")
    .select(`*, exam:exams!inner(*), body:bodies(*)`)
    .eq("exam.qualification_code", qualification)
    .order("application_end", { ascending: true });
  if (error || !data) return [];
  return data as unknown as CycleWithApplicationState[];
}

export async function getCyclesByCategory(categorySlug: string): Promise<CycleWithApplicationState[]> {
  const { data, error } = await supabase
    .from("cycle_application_state")
    .select(`*, exam:exams!inner(*), body:bodies(*)`)
    .eq("exam.category_slug", categorySlug)
    .order("application_end", { ascending: true });
  if (error || !data) return [];
  return data as unknown as CycleWithApplicationState[];
}

export async function getCyclesByState(stateSlug: string): Promise<CycleWithApplicationState[]> {
  const { data, error } = await supabase
    .from("cycle_application_state")
    .select(`*, exam:exams(*), body:bodies!inner(*)`)
    .eq("body.state_slug", stateSlug)
    .order("application_end", { ascending: true });
  if (error || !data) return [];
  return data as unknown as CycleWithApplicationState[];
}

export async function getAllCategories(): Promise<CategoryRow[]> {
  const { data, error } = await supabase.from("categories").select("*").order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data as CategoryRow[];
}

export async function getAllStates(): Promise<StateRow[]> {
  const { data, error } = await supabase.from("states").select("*").order("sort_order", { ascending: true });
  if (error || !data) return [];
  return data as StateRow[];
}

export async function getCategoryBySlug(slug: string): Promise<CategoryRow | null> {
  const { data, error } = await supabase.from("categories").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) return null;
  return data as CategoryRow;
}

export async function getStateBySlug(slug: string): Promise<StateRow | null> {
  const { data, error } = await supabase.from("states").select("*").eq("slug", slug).maybeSingle();
  if (error || !data) return null;
  return data as StateRow;
}

export async function getAllCategorySlugs(): Promise<string[]> {
  const { data, error } = await supabase.from("categories").select("slug");
  if (error || !data) return [];
  return data.map((r) => r.slug as string);
}

export async function getAllStateSlugs(): Promise<string[]> {
  const { data, error } = await supabase.from("states").select("slug");
  if (error || !data) return [];
  return data.map((r) => r.slug as string);
}
