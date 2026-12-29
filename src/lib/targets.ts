import type { RoutineItem } from '@/db/repo';
import { formatDuration } from '@/lib/format';

/** "3 × 10 reps", "3 × 0:30", or the item's own wording ("2–3 × 10–12"). */
export function targetLabel(it: Pick<RoutineItem, 'sets' | 'reps' | 'seconds' | 'scheme'>) {
  if (it.scheme) return it.scheme;
  const per = it.seconds ? formatDuration(it.seconds) : it.reps ? `${it.reps} reps` : 'reps';
  return `${it.sets} × ${per}`;
}

/** "Rest 60 s", "Rest 2–3 min", "No rest", or null when the plan doesn't say. */
export function restLabel(it: Pick<RoutineItem, 'rest_seconds' | 'rest_max_seconds'>) {
  const from = it.rest_seconds;
  if (from == null) return null;
  const to = it.rest_max_seconds ?? from;
  if (!to) return 'No rest';
  const inMinutes = from >= 120 && from % 60 === 0 && to % 60 === 0;
  const range = [...new Set([from, to])].map((s) => (inMinutes ? s / 60 : s)).join('–');
  return `Rest ${range} ${inMinutes ? 'min' : 's'}`;
}

/** What a label like "2A", "Station 3" or "Warm-up" groups under: supersets and warm-ups stay together. */
export function groupOf(label: string | null) {
  return label?.match(/^\d+/)?.[0] ?? label?.replace(/ \d+$/, '') ?? null;
}
