import { r as reactExports, E as EventType, j as jsxRuntimeExports, d as Button, i as Label, I as Input } from "./index-DMYoSv5f.js";
import { P as Plus, a as Pen, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-DBMRKevQ.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { T as Textarea } from "./textarea-wNo8IYEg.js";
import { j as useEvents } from "./useApi-oYAPIAx1.js";
import { b as formatDate } from "./attendance-7B0TU1Of.js";
import { C as Calendar } from "./calendar-GTPT4e0a.js";
import { M as MapPin } from "./map-pin-D6kEOw71.js";
import { X } from "./x-HDWJ8ttk.js";
const EMPTY_FORM = {
  title: "",
  description: "",
  date: "",
  time: "09:00",
  location: "",
  eventType: EventType.academic,
  organizer: "",
  targetAudience: "All Students"
};
const EVENT_TYPE_STYLE = {
  [EventType.academic]: "bg-blue-100 text-blue-700",
  [EventType.cultural]: "bg-purple-100 text-purple-700",
  [EventType.sports]: "bg-orange-100 text-orange-700",
  [EventType.social]: "bg-teal-100 text-teal-700",
  [EventType.other]: "bg-muted text-muted-foreground"
};
const AUDIENCES = [
  "All Students",
  "CSE",
  "ECE",
  "EEE",
  "MECH",
  "CIVIL",
  "IT",
  "Faculty",
  "All"
];
function AdminEvents() {
  const { data: events = [], isLoading } = useEvents();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [localOverrides, setLocalOverrides] = reactExports.useState({});
  const [localDeleted, setLocalDeleted] = reactExports.useState(/* @__PURE__ */ new Set());
  const [localAdded, setLocalAdded] = reactExports.useState([]);
  const tsFromForm = (d, t) => {
    const dt = /* @__PURE__ */ new Date(`${d}T${t}:00`);
    return BigInt(dt.getTime()) * BigInt(1e6);
  };
  const allEvents = [
    ...events.filter((e) => !localDeleted.has(e.id.toString())).map((e) => {
      const ov = localOverrides[e.id.toString()];
      return ov ? {
        ...e,
        title: ov.title,
        description: ov.description,
        location: ov.location,
        eventType: ov.eventType,
        organizer: ov.organizer,
        targetAudience: ov.targetAudience,
        date: tsFromForm(ov.date, ov.time)
      } : e;
    }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      organizer: f.organizer,
      title: f.title,
      date: f.date ? tsFromForm(f.date, f.time) : BigInt(Date.now()) * BigInt(1e6),
      createdAt: BigInt(Date.now()) * BigInt(1e6),
      createdBy: { __principal__: "" },
      description: f.description,
      targetAudience: f.targetAudience,
      location: f.location,
      eventType: f.eventType
    }))
  ];
  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };
  const openEdit = (e) => {
    setEditing(e);
    const ms = Number(e.date / BigInt(1e6));
    const d = new Date(ms);
    setForm({
      title: e.title,
      description: e.description,
      date: d.toISOString().split("T")[0],
      time: d.toTimeString().slice(0, 5),
      location: e.location,
      eventType: e.eventType,
      organizer: e.organizer,
      targetAudience: e.targetAudience
    });
    setModalOpen(true);
  };
  const handleSave = () => {
    if (!form.title) return;
    if (editing && editing.id >= BigInt(0)) {
      setLocalOverrides((prev) => ({ ...prev, [editing.id.toString()]: form }));
    } else if (editing) {
      const idx = -Number(editing.id) - 1;
      setLocalAdded((prev) => {
        const next = [...prev];
        next[idx] = form;
        return next;
      });
    } else {
      setLocalAdded((prev) => [...prev, form]);
    }
    setModalOpen(false);
  };
  const handleDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.id >= BigInt(0)) {
      setLocalDeleted((prev) => new Set(prev).add(deleteTarget.id.toString()));
    } else {
      const idx = -Number(deleteTarget.id) - 1;
      setLocalAdded((prev) => prev.filter((_, i) => i !== idx));
    }
    setDeleteTarget(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "admin.events.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Events Management" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Schedule and manage campus events" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "gap-2",
          "data-ocid": "admin.events.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            "Add Event"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: Object.values(EventType).map((t) => {
      const count = allEvents.filter((e) => e.eventType === t).length;
      return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground capitalize", children: [
          t,
          " Events"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xl font-bold font-display text-foreground mt-1", children: count })
      ] }, t);
    }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Title" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "Type" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Date" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell", children: "Location" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden lg:table-cell", children: "Organizer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell", children: "Audience" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        allEvents.map((event, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `admin.event.item.${idx + 1}`,
            className: "border-b border-border last:border-0 hover:bg-primary/5 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: event.title }),
                event.description && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground truncate max-w-[180px] mt-0.5", children: event.description })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs px-2 py-0.5 rounded font-medium capitalize ${EVENT_TYPE_STYLE[event.eventType]}`,
                  children: event.eventType
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1 text-muted-foreground text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { size: 11 }),
                formatDate(event.date)
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground text-xs", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { size: 11 }),
                event.location
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground text-xs hidden lg:table-cell", children: event.organizer }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center text-muted-foreground capitalize text-xs hidden md:table-cell", children: event.targetAudience }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => openEdit(event),
                    className: "p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth",
                    "aria-label": "Edit event",
                    "data-ocid": `admin.event.edit_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 13 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setDeleteTarget(event),
                    className: "p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth",
                    "aria-label": "Delete event",
                    "data-ocid": `admin.event.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                  }
                )
              ] }) })
            ]
          },
          event.id.toString()
        )),
        allEvents.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 7,
            className: "px-4 py-10 text-center text-muted-foreground",
            "data-ocid": "admin.events.empty_state",
            children: "No events scheduled"
          }
        ) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: modalOpen, onOpenChange: setModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "admin.events.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editing ? "Edit Event" : "Add New Event" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-title", children: "Event Title *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ev-title",
              placeholder: "e.g. Annual Tech Fest 2024",
              value: form.title,
              onChange: (e) => setForm((f) => ({ ...f, title: e.target.value })),
              "data-ocid": "admin.events.title_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-desc", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Textarea,
            {
              id: "ev-desc",
              rows: 2,
              placeholder: "Brief description of the event...",
              value: form.description,
              onChange: (e) => setForm((f) => ({ ...f, description: e.target.value })),
              "data-ocid": "admin.events.description_textarea"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-date", children: "Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ev-date",
              type: "date",
              value: form.date,
              onChange: (e) => setForm((f) => ({ ...f, date: e.target.value })),
              "data-ocid": "admin.events.date_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-time", children: "Time" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ev-time",
              type: "time",
              value: form.time,
              onChange: (e) => setForm((f) => ({ ...f, time: e.target.value })),
              "data-ocid": "admin.events.time_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-loc", children: "Location" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ev-loc",
              placeholder: "e.g. Main Auditorium, Ground Floor",
              value: form.location,
              onChange: (e) => setForm((f) => ({ ...f, location: e.target.value })),
              "data-ocid": "admin.events.location_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-type", children: "Event Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "ev-type",
              value: form.eventType,
              onChange: (e) => setForm((f) => ({
                ...f,
                eventType: e.target.value
              })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring capitalize",
              "data-ocid": "admin.events.type_select",
              children: Object.values(EventType).map((t) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: t, className: "capitalize", children: t }, t))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-audience", children: "Target Audience" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "ev-audience",
              value: form.targetAudience,
              onChange: (e) => setForm((f) => ({ ...f, targetAudience: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.events.audience_select",
              children: AUDIENCES.map((a) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: a, children: a }, a))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "ev-org", children: "Organizer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "ev-org",
              placeholder: "e.g. HITAM Student Council",
              value: form.organizer,
              onChange: (e) => setForm((f) => ({ ...f, organizer: e.target.value })),
              "data-ocid": "admin.events.organizer_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setModalOpen(false),
            "data-ocid": "admin.events.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: !form.title,
            "data-ocid": "admin.events.submit_button",
            children: editing ? "Save Changes" : "Add Event"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-sm",
            "data-ocid": "admin.events.delete_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Delete Event?" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Remove ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteTarget == null ? void 0 : deleteTarget.title }),
                " from the schedule?"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setDeleteTarget(null),
                    "data-ocid": "admin.events.delete_cancel_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14, className: "mr-1" }),
                      "Cancel"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "destructive",
                    onClick: handleDelete,
                    "data-ocid": "admin.events.delete_confirm_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14, className: "mr-1" }),
                      "Delete"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  AdminEvents as default
};
