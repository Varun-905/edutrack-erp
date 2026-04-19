import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MapPin, User } from "lucide-react";
import { useEvents } from "../../hooks/useApi";
import { EventType } from "../../types";
import { formatDate } from "../../utils/attendance";

const eventTypeColor: Record<EventType, string> = {
  [EventType.academic]: "bg-blue-100 text-blue-700",
  [EventType.cultural]: "bg-purple-100 text-purple-700",
  [EventType.sports]: "bg-orange-100 text-orange-700",
  [EventType.social]: "bg-teal-100 text-teal-700",
  [EventType.other]: "bg-muted text-muted-foreground",
};

export default function StudentEvents() {
  const { data: events = [], isLoading } = useEvents();

  return (
    <div className="p-6 space-y-6" data-ocid="student.events.page">
      <h1 className="text-2xl font-bold font-display text-foreground">
        Events
      </h1>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["a", "b", "c", "d"].map((k) => (
            <Skeleton key={k} className="h-40 w-full" />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div
          className="data-card text-center py-12"
          data-ocid="student.events.empty_state"
        >
          <p className="text-muted-foreground">No events scheduled</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((event, idx) => (
            <div
              key={event.id.toString()}
              className="data-card hover:shadow-md transition-smooth"
              data-ocid={`student.events.item.${idx + 1}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded font-medium capitalize ${eventTypeColor[event.eventType]}`}
                  >
                    {event.eventType}
                  </span>
                  <h3 className="font-semibold text-foreground mt-1.5">
                    {event.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {event.description}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-xs font-semibold text-primary">
                    {formatDate(event.date)}
                  </p>
                </div>
              </div>
              <div className="section-divider" />
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <MapPin size={11} />
                  {event.location}
                </span>
                <span className="flex items-center gap-1">
                  <User size={11} />
                  {event.organizer}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
