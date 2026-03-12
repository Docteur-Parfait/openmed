"use client";

import { useRouter } from "next/navigation";
import type { Slot } from "@/lib/mockData";

export function SlotPicker({
  slots,
  doctorId,
}: {
  slots: Slot[];
  doctorId: string;
}) {
  const router = useRouter();

  const handleSelect = (slot: Slot) => {
    router.push(`/booking?doctorId=${doctorId}&slotId=${slot.id}`);
  };

  // Group slots by day
  const grouped: Record<string, Slot[]> = {};
  for (const slot of slots) {
    if (!grouped[slot.day]) grouped[slot.day] = [];
    grouped[slot.day].push(slot);
  }

  const dayOrder = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const sortedDays = Object.keys(grouped).sort(
    (a, b) => dayOrder.indexOf(a) - dayOrder.indexOf(b)
  );

  return (
    <div>
      <h3 className="text-lg font-bold text-openmed-secondary mb-4">Available Slots</h3>
      <div className="space-y-4">
        {sortedDays.map((day) => (
          <div key={day}>
            <div className="text-sm font-semibold text-openmed-secondary mb-2">{day}</div>
            <div className="flex flex-wrap gap-2">
              {grouped[day].map((slot) => (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => handleSelect(slot)}
                  className="rounded-lg border border-openmed-muted-border bg-white px-4 py-2.5 text-sm font-medium text-openmed-secondary hover:border-openmed-primary hover:bg-openmed-primary/5 hover:text-openmed-primary transition-all"
                >
                  {slot.time}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
