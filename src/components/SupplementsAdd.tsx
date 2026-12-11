"use client";

// Ioanna's supplements (11 Dec 2026), added to Reminders once: taking them each day (saffron and omega-3 at lunch,
// Sunfiber in the evening, with a phone notification) and reordering each a month before it runs out, counted
// from starting them on 11 Dec. Fixed ids so a second device or a sync can't add them twice; the "added" mark
// in settings keeps a deleted one from coming back.

import { useEffect } from "react";
import { useStore, type Task } from "@/lib/store";

const MARK = "supplements-2026-12";

function reminder(id: string, title: string, due: string, extra: Partial<Task>): Task {
  return {
    id,
    title,
    areaId: "care",
    dueDate: due,
    minutes: 2,
    energy: "low",
    isEssential: false,
    completedAt: null,
    createdAt: new Date().toISOString(),
    ...extra,
  };
}

const SUPPLEMENTS: Task[] = [
  // Every day, with a notification at the time.
  reminder("supp-lunch", "Take saffron and omega-3 (1 capsule + 1 softgel)", "2026-12-11", {
    repeat: { every: 1, unit: "day" },
    repeatFromDone: true, // a missed day doesn't leave a backlog: the next one is the day after you tick it
    remindAt: "2026-12-11T13:00",
    minutes: 1,
  }),
  reminder("supp-evening", "Take Sunfiber (half a scoop until 17 Dec, then 1 scoop)", "2026-12-11", {
    repeat: { every: 1, unit: "day" },
    repeatFromDone: true, // a missed day doesn't leave a backlog: the next one is the day after you tick it
    remindAt: "2026-12-11T20:00",
    minutes: 1,
  }),
  // Reorder a month before each runs out (saffron and omega-3 last ~2 months, Sunfiber ~5 weeks).
  reminder("supp-reorder-saffron", "Reorder saffron (60 caps)", "2027-01-09", {
    repeat: { every: 2, unit: "month" },
    repeatFromDone: true,
    showBefore: 3,
    minutes: 5,
  }),
  reminder("supp-reorder-omega", "Reorder Naturelo omega-3 (60 softgels)", "2027-01-09", {
    repeat: { every: 2, unit: "month" },
    repeatFromDone: true,
    showBefore: 3,
    minutes: 5,
  }),
  reminder("supp-reorder-fiber", "Reorder Sunfiber (210 g)", "2026-12-14", {
    repeat: { every: 4, unit: "week" },
    repeatFromDone: true,
    minutes: 5,
  }),
];

export function SupplementsAdd() {
  const { ready, settings, importTasks, updateSettings } = useStore();
  useEffect(() => {
    if (!ready || settings.added?.includes(MARK)) return;
    importTasks(SUPPLEMENTS);
    updateSettings({ added: [...(settings.added ?? []), MARK] });
  }, [ready, settings.added, importTasks, updateSettings]);
  return null;
}
