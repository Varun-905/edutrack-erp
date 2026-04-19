import { j as jsxRuntimeExports, U as User, E as EventType } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { j as useEvents } from "./useApi-oYAPIAx1.js";
import { b as formatDate } from "./attendance-7B0TU1Of.js";
import { M as MapPin } from "./map-pin-D6kEOw71.js";
const eventTypeColor = {
  [EventType.academic]: "bg-blue-100 text-blue-700",
  [EventType.cultural]: "bg-purple-100 text-purple-700",
  [EventType.sports]: "bg-orange-100 text-orange-700",
  [EventType.social]: "bg-teal-100 text-teal-700",
  [EventType.other]: "bg-muted text-muted-foreground"
};
function StudentEvents() {
  const { data: events = [], isLoading } = useEvents();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student.events.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Events" }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-40 w-full" }, k)) }) : events.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "data-card text-center py-12",
        "data-ocid": "student.events.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "No events scheduled" })
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: events.map((event, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card hover:shadow-md transition-smooth",
        "data-ocid": `student.events.item.${idx + 1}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs px-2 py-0.5 rounded font-medium capitalize ${eventTypeColor[event.eventType]}`,
                  children: event.eventType
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground mt-1.5", children: event.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1 line-clamp-2", children: event.description })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-right shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary", children: formatDate(event.date) }) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-divider" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 11 }),
              event.location
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 11 }),
              event.organizer
            ] })
          ] })
        ]
      },
      event.id.toString()
    )) })
  ] });
}
export {
  StudentEvents as default
};
