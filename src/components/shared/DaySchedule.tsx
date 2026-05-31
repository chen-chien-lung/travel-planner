import ItineraryCard from '@/components/cards/ItineraryCard';
import type { ItineraryDay } from '@/types';

interface DayScheduleProps {
  day: ItineraryDay;
}

export default function DaySchedule({ day }: DayScheduleProps) {
  const allItems = [
    ...day.morning,
    day.lunch,
    ...day.afternoon,
    day.dinner,
    ...day.evening,
  ];

  return (
    <div>
      {allItems.map((item, idx) => (
        <ItineraryCard key={item.id} item={item} isLast={idx === allItems.length - 1} />
      ))}
    </div>
  );
}
