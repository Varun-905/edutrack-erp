import { E as EventType, j as jsxRuntimeExports } from "./index-DMYoSv5f.js";
import { d as useUpcomingEvents } from "./useApi-oYAPIAx1.js";
const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec"
];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const EVENT_TYPE_COLORS = {
  [EventType.academic]: "bg-blue-100 text-blue-700 border-blue-200",
  [EventType.cultural]: "bg-purple-100 text-purple-700 border-purple-200",
  [EventType.sports]: "bg-emerald-100 text-emerald-700 border-emerald-200",
  [EventType.social]: "bg-amber-100 text-amber-700 border-amber-200",
  [EventType.other]: "bg-muted text-muted-foreground border-border"
};
const SAMPLE_EVENTS = [
  {
    id: 1n,
    title: "Mid-Semester Examinations",
    date: BigInt(Date.parse("2025-01-15") * 1e6),
    eventType: EventType.academic,
    location: "Main Examination Hall",
    description: "Mid-term exams for all branches",
    organizer: "Examination Cell",
    createdAt: 0n,
    createdBy: {},
    targetAudience: "All",
    endDate: void 0
  },
  {
    id: 2n,
    title: "Annual Tech Fest – TechVision 2025",
    date: BigInt(Date.parse("2025-01-22") * 1e6),
    eventType: EventType.cultural,
    location: "Auditorium",
    description: "Annual tech showcase and competitions",
    organizer: "Student Council",
    createdAt: 0n,
    createdBy: {},
    targetAudience: "All",
    endDate: void 0
  },
  {
    id: 3n,
    title: "Sports Day – Inter-Branch Tournament",
    date: BigInt(Date.parse("2025-02-01") * 1e6),
    eventType: EventType.sports,
    location: "Sports Complex",
    description: "Annual sports competition between branches",
    organizer: "Sports Committee",
    createdAt: 0n,
    createdBy: {},
    targetAudience: "All",
    endDate: void 0
  },
  {
    id: 4n,
    title: "Campus Placement Drive – Infosys",
    date: BigInt(Date.parse("2025-02-08") * 1e6),
    eventType: EventType.academic,
    location: "Placement Cell",
    description: "Off-campus placement opportunity",
    organizer: "Placement Office",
    createdAt: 0n,
    createdBy: {},
    targetAudience: "4th Year",
    endDate: void 0
  },
  {
    id: 5n,
    title: "Cultural Night – Rang De Basanti",
    date: BigInt(Date.parse("2025-02-14") * 1e6),
    eventType: EventType.cultural,
    location: "Open Air Theatre",
    description: "Annual cultural celebration",
    organizer: "Cultural Committee",
    createdAt: 0n,
    createdBy: {},
    targetAudience: "All",
    endDate: void 0
  },
  {
    id: 6n,
    title: "Industry Expert Lecture – AI & ML",
    date: BigInt(Date.parse("2025-02-20") * 1e6),
    eventType: EventType.academic,
    location: "Seminar Hall A",
    description: "Guest lecture from Google AI team",
    organizer: "CS Department",
    createdAt: 0n,
    createdBy: {},
    targetAudience: "CS/IT",
    endDate: void 0
  }
];
function StudentCalendar() {
  const { data: eventsFromBackend = [] } = useUpcomingEvents();
  const events = eventsFromBackend.length > 0 ? eventsFromBackend : SAMPLE_EVENTS;
  const now = /* @__PURE__ */ new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const eventDates = new Set(
    events.map((e) => {
      const d = new Date(Number(e.date / BigInt(1e6)));
      return d.getMonth() === currentMonth && d.getFullYear() === currentYear ? d.getDate() : -1;
    }).filter((d) => d > 0)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_calendar.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Academic Calendar" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 data-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-semibold text-foreground mb-4", children: [
          MONTHS[currentMonth],
          " ",
          currentYear
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-7 gap-1 text-center", children: [
          DAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "text-xs font-semibold text-muted-foreground py-2",
              children: d
            },
            d
          )),
          ["a", "b", "c", "d", "e", "f"].slice(0, firstDay).map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", {}, k)),
          Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const isToday = day === now.getDate();
            const hasEvent = eventDates.has(day);
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `py-2 text-sm rounded-md relative cursor-default select-none transition-colors ${isToday ? "bg-primary text-primary-foreground font-bold" : hasEvent ? "bg-accent/20 text-foreground font-medium" : "text-foreground hover:bg-muted/50"}`,
                "data-ocid": `student_calendar.day.${day}`,
                children: [
                  day,
                  hasEvent && !isToday && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" })
                ]
              },
              day
            );
          })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-4 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-full bg-primary inline-block" }),
            " ",
            "Today"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3 h-3 rounded-full bg-accent/40 inline-block" }),
            " ",
            "Event"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Upcoming Events" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 max-h-[480px] overflow-y-auto pr-1", children: [
          events.map((event, idx) => {
            const d = new Date(Number(event.date / BigInt(1e6)));
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: `flex gap-3 p-3 rounded-md border ${EVENT_TYPE_COLORS[event.eventType] ?? "bg-muted/30 border-border"}`,
                "data-ocid": `student_calendar.event.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-10 h-10 rounded-md bg-white/60 flex flex-col items-center justify-center shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] font-bold uppercase", children: MONTHS[d.getMonth()] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold leading-none", children: d.getDate() })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold truncate", children: event.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-70 mt-0.5", children: event.location }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-60 capitalize mt-0.5", children: event.eventType })
                  ] })
                ]
              },
              event.id.toString()
            );
          }),
          events.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: "text-muted-foreground text-sm",
              "data-ocid": "student_calendar.events.empty_state",
              children: "No upcoming events"
            }
          )
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "All Scheduled Events" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: events.map((ev, idx) => {
        const d = new Date(Number(ev.date / BigInt(1e6)));
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `p-4 rounded-lg border ${EVENT_TYPE_COLORS[ev.eventType] ?? "bg-muted/20 border-border"}`,
            "data-ocid": `student_calendar.event_card.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm leading-snug", children: ev.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white/50 shrink-0", children: ev.eventType })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-70 mt-2", children: d.toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long"
              }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-60 mt-1", children: ev.location }),
              ev.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs opacity-70 mt-2 line-clamp-2", children: ev.description })
            ]
          },
          ev.id.toString()
        );
      }) })
    ] })
  ] });
}
export {
  StudentCalendar as default
};
