"use client";

import { useMemo } from "react";
import NativeSelect from "@/components/ui/NativeSelect";
import { useRouter } from "@/i18n/navigation";

type Subject = { id: number; name: string };

type Props = {
  category: string;
  sp: Record<string, string | undefined>;
  subjects: Subject[];
  label: string;
  allSubjectsLabel: string;
};

const ALL = "all";

export default function SubjectSelectMobile({
  category,
  sp,
  subjects,
  label,
  allSubjectsLabel,
}: Props) {
  const router = useRouter();
  const selected = useMemo(
    () => (sp.subjects ?? "").trim() || ALL,
    [sp.subjects],
  );

  const handleChange = (value: string) => {
    const params = new URLSearchParams();
    if (sp.size) params.set("size", sp.size);
    if (value && value !== ALL) params.set("subjects", value);
    const query = params.toString();
    router.push(
      query ? `/tickets/${category}?${query}` : `/tickets/${category}`,
    );
  };

  return (
    <div className="w-full min-w-0 lg:hidden">
      <label
        htmlFor="tickets-subject-select"
        className="mb-2 block truncate text-sm font-medium text-fg-muted"
      >
        {label}
      </label>
      <NativeSelect
        id="tickets-subject-select"
        wideInset
        value={selected}
        onChange={handleChange}
        options={[
          { value: ALL, label: allSubjectsLabel },
          ...subjects.map((s) => ({
            value: String(s.id),
            label: s.name,
          })),
        ]}
      />
    </div>
  );
}
