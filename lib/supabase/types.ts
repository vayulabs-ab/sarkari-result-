// Hand-written types matching merasafar_supabase_schema.sql (schema/table names
// are unchanged by the ExamSafar rebrand — this is a frontend-only rename).
// Kept close to the SQL so drift is easy to spot; regenerate via the
// Supabase CLI (`supabase gen types typescript`) once the project is live.

export type QualificationCode = "10th" | "12th" | "graduate" | "pg";

export type BodyLevel = "central" | "state";

export type CycleStatus =
  | "application_open"
  | "closing_soon"
  | "upcoming"
  | "admit_card"
  | "result_awaited"
  | "result_out"
  | "completed"
  | "exam_scheduled";

export type DatePrecision = "day" | "month" | "tentative";

export type CycleLinkKind =
  | "notification"
  | "apply"
  | "admit_card"
  | "result"
  | "answer_key"
  | "website"
  | "other";

export type UpdateKind =
  | "notification"
  | "date_change"
  | "city_intimation"
  | "admit_card"
  | "answer_key"
  | "result"
  | "info";

export type UpdateTabLink =
  | "overview"
  | "apply"
  | "syllabus"
  | "pattern"
  | "cutoff"
  | "admit_card"
  | "result";

export type UpdateStatus =
  | "unverified"
  | "auto_verified"
  | "manual_verified"
  | "rejected";

export type ApplicationState = "active" | "upcoming" | "other";

export interface StateRow {
  slug: string;
  name: string;
  name_hi: string | null;
  sort_order: number;
}

export interface CategoryRow {
  slug: string;
  name: string;
  name_hi: string | null;
  icon: string | null;
  sort_order: number;
}

export interface BodyRow {
  slug: string;
  name: string;
  name_hi: string | null;
  short_name: string;
  level: BodyLevel;
  state_slug: string | null;
  color: string;
  logo_url: string | null;
  official_url: string | null;
  description: string | null;
  description_hi: string | null;
  views_alltime: number;
  popularity_rank: number | null;
  created_at: string;
  updated_at: string;
}

export interface SyllabusSubject {
  subject: string;
  subject_hi?: string;
  topics: string[];
  topics_hi?: string[];
}

export interface PatternSection {
  name: string;
  questions: number;
  marks: number;
}

export interface PatternStage {
  stage_name: string;
  stage_name_hi?: string;
  duration_minutes?: number;
  total_marks?: number;
  negative_marking_note?: string;
  sections?: PatternSection[];
}

export interface FeeRow {
  category: string;
  amount: number;
  notes?: string;
}

export interface FaqRow {
  q: string;
  q_hi?: string;
  a: string;
  a_hi?: string;
}

export interface ExamRow {
  slug: string;
  body_slug: string | null;
  category_slug: string | null;
  name: string;
  name_hi: string | null;
  qualification_code: QualificationCode;
  description: string | null;
  description_hi: string | null;
  official_url: string | null;
  syllabus: SyllabusSubject[];
  pattern: PatternStage[];
  fees: FeeRow[];
  faqs: FaqRow[];
  created_at: string;
  updated_at: string;
  category?: CategoryRow | null;
}

export interface ExamCycleRow {
  id: string;
  exam_slug: string | null;
  body_slug: string | null;
  title: string;
  title_hi: string | null;
  status: CycleStatus;
  vacancy: number;
  vacancy_note: string | null;
  age_min: number | null;
  age_max: number | null;
  age_relaxation_note: string | null;
  summary: string | null;
  summary_hi: string | null;
  posts: string | null;
  posts_hi: string | null;
  schedule_note: string | null;
  application_start: string | null;
  application_end: string | null;
  apply_url: string | null;
  apply_note?: string | null;
  views_14d: number;
  views_alltime: number;
  popularity_rank_14d: number | null;
  generated_at: string | null;
  last_checked: string | null;
  source_hash: string | null;
  created_at: string;
  updated_at: string;
}

export interface CycleWithApplicationState extends ExamCycleRow {
  application_state: ApplicationState;
  exam?: ExamRow | null;
  body?: BodyRow | null;
}

export interface StageRow {
  id: number;
  cycle_id: string;
  name: string;
  name_hi: string | null;
  date: string | null;
  done: boolean;
  precision: DatePrecision | null;
  sort_order: number;
}

export interface KeyDateRow {
  id: number;
  cycle_id: string;
  label: string;
  label_hi: string | null;
  date: string;
  is_deadline: boolean;
  precision: DatePrecision | null;
  sort_order: number;
}

export interface VacancyHistoryRow {
  id: number;
  exam_slug: string;
  year: number;
  seats: number;
}

export interface CutoffRow {
  id: number;
  cycle_id: string;
  category: string;
  phase: string | null;
  marks: number | null;
  sort_order: number;
}

export interface CycleLinkRow {
  id: number;
  cycle_id: string;
  label: string;
  label_hi: string | null;
  url: string;
  kind: CycleLinkKind;
  verified: boolean;
}

export interface UpdateRow {
  id: number;
  cycle_id: string;
  text: string;
  text_hi: string | null;
  kind: UpdateKind;
  tab_link: UpdateTabLink;
  status: UpdateStatus;
  source_type: "official" | "telegram" | "website" | null;
  source_ref: string | null;
  short_label: string | null;
  published_at: string;
  verified_at: string | null;
  created_at: string;
}

// Migration v2 narrowed contact_type to drop 'sms' — whatsapp/telegram only.
export type ContactType = "whatsapp" | "telegram";

export interface AppUserRow {
  id: string;
  contact_type: ContactType;
  contact_value: string;
  display_name: string | null;
  verified: boolean;
  created_at: string;
}

export interface FollowRow {
  id: number;
  user_id: string;
  cycle_id: string;
  created_at: string;
}

// Convenience joined shapes used by data-access helpers.
export interface ExamCycleWithRelations extends ExamCycleRow {
  exam: ExamRow | null;
  body: BodyRow | null;
}

export interface UpdateWithRelations extends UpdateRow {
  exam_cycle: (ExamCycleRow & { body: BodyRow | null; exam: ExamRow | null }) | null;
}
