import { supabase } from "@/lib/supabase/client";
import type { Locale } from "@/lib/site-config";
import { localizedPath } from "@/lib/i18n/config";
import { getDictionary, withFallback } from "@/lib/i18n/dictionary";
import type { BodyRow, CategoryRow } from "@/lib/supabase/types";

const qualifications: Array<{ value: string; en: string; hi: string }> = [
  { value: "10th", en: "10th Pass", hi: "10वीं पास" },
  { value: "12th", en: "12th Pass", hi: "12वीं पास" },
  { value: "graduate", en: "Graduate", hi: "स्नातक" },
  { value: "pg", en: "Post Graduate", hi: "स्नातकोत्तर" },
];

export async function SearchFilterForm({
  locale,
  bodySlug,
  initial,
}: {
  locale: Locale;
  bodySlug?: string;
  initial?: { q?: string; qualification?: string; age?: string; conductedBy?: string; category?: string };
}) {
  const dict = getDictionary(locale);

  const [{ data: bodies }, { data: categories }] = await Promise.all([
    bodySlug ? Promise.resolve({ data: [] as BodyRow[] }) : supabase.from("bodies").select("*").order("short_name"),
    supabase.from("categories").select("*").order("sort_order"),
  ]);

  return (
    <form
      method="GET"
      action={localizedPath(locale, "/search")}
      className="grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-4"
    >
      {bodySlug && <input type="hidden" name="conductedBy" value={bodySlug} />}

      <label className="col-span-2 flex flex-col gap-1 sm:col-span-4">
        <span className="text-xs font-medium text-ink-muted">{locale === "hi" ? "खोजें" : "Search by name"}</span>
        <input
          type="text"
          name="q"
          defaultValue={initial?.q ?? ""}
          placeholder={dict.common.searchPlaceholder}
          className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-primary focus:outline-none"
        />
      </label>

      <label className="col-span-2 flex flex-col gap-1 sm:col-span-1">
        <span className="text-xs font-medium text-ink-muted">{dict.common.qualification}</span>
        <select
          name="qualification"
          defaultValue={initial?.qualification ?? ""}
          className="rounded-lg border border-stone-300 px-2 py-2 text-sm focus:border-primary focus:outline-none"
        >
          <option value="">{dict.common.all}</option>
          {qualifications.map((q) => (
            <option key={q.value} value={q.value}>
              {locale === "hi" ? q.hi : q.en}
            </option>
          ))}
        </select>
      </label>

      <label className="col-span-2 flex flex-col gap-1 sm:col-span-1">
        <span className="text-xs font-medium text-ink-muted">{dict.common.age}</span>
        <input
          type="number"
          name="age"
          min={15}
          max={65}
          defaultValue={initial?.age ?? ""}
          placeholder="e.g. 24"
          className="rounded-lg border border-stone-300 px-2 py-2 text-sm focus:border-primary focus:outline-none"
        />
      </label>

      {!bodySlug && (
        <label className="col-span-2 flex flex-col gap-1 sm:col-span-1">
          <span className="text-xs font-medium text-ink-muted">{dict.common.conductedBy}</span>
          <select
            name="conductedBy"
            defaultValue={initial?.conductedBy ?? ""}
            className="rounded-lg border border-stone-300 px-2 py-2 text-sm focus:border-primary focus:outline-none"
          >
            <option value="">{dict.common.all}</option>
            {(bodies as BodyRow[] | null)?.map((b) => (
              <option key={b.slug} value={b.slug}>
                {withFallback(locale, b.name, b.name_hi)}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="col-span-2 flex flex-col gap-1 sm:col-span-1">
        <span className="text-xs font-medium text-ink-muted">{dict.common.category}</span>
        <select
          name="category"
          defaultValue={initial?.category ?? ""}
          className="rounded-lg border border-stone-300 px-2 py-2 text-sm focus:border-primary focus:outline-none"
        >
          <option value="">{dict.common.all}</option>
          {(categories as CategoryRow[] | null)?.map((c) => (
            <option key={c.slug} value={c.slug}>
              {withFallback(locale, c.name, c.name_hi)}
            </option>
          ))}
        </select>
      </label>

      <button
        type="submit"
        className="col-span-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark sm:col-span-4"
      >
        {dict.nav.search}
      </button>
    </form>
  );
}
