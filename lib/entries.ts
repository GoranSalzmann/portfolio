import type { Entry } from "@/lib/entry";
import { hobbyEntries } from "@/lib/hobbies";
import { projects } from "@/lib/projects";

const lists: Record<Entry["kind"], Entry[]> = {
  project: projects,
  hobby: hobbyEntries,
};

/** Previous and next entry of the same kind, if any. */
export function adjacentEntries(entry: Pick<Entry, "kind" | "slug">) {
  const list = lists[entry.kind];
  const i = list.findIndex((e) => e.slug === entry.slug);
  return {
    prev: i > 0 ? list[i - 1] : undefined,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined,
  };
}
