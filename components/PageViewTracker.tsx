"use client";

import { useEffect } from "react";
import { supabase } from "@/lib/supabase/client";

export function PageViewTracker({
  entityType,
  entityId,
}: {
  entityType: "exam_cycle" | "body";
  entityId: string;
}) {
  useEffect(() => {
    supabase
      .from("page_views")
      .insert({ entity_type: entityType, entity_id: entityId })
      .then(() => {});
  }, [entityType, entityId]);

  return null;
}
