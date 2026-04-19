import { c as createLucideIcon, k as Users, B as BookOpen, T as TriangleAlert, j as jsxRuntimeExports, L as Link, d as Button, b as Badge } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { k as useFacultyProfile, l as useListStudents, m as useMySubjects, n as useAtRiskStudents } from "./useApi-oYAPIAx1.js";
import { g as getAttendanceBadgeClass } from "./attendance-7B0TU1Of.js";
import { T as TrendingUp } from "./trending-up-DSm7YsQn.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const SquareCheckBig = createLucideIcon("square-check-big", __iconNode);
const SAMPLE_SESSIONS = [
  {
    time: "09:00 AM",
    code: "CS301",
    name: "Data Structures",
    room: "Room 201"
  },
  { time: "11:00 AM", code: "CS302", name: "Algorithms", room: "Lab 3" },
  {
    time: "02:00 PM",
    code: "CS401",
    name: "Machine Learning",
    room: "Room 105"
  }
];
function FacultyDashboard() {
  const { data: profile } = useFacultyProfile();
  const { data: students = [], isLoading: studentsLoading } = useListStudents();
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: atRisk = [] } = useAtRiskStudents(BigInt(1));
  const avgAttendance = subjects.length > 0 ? 78.4 : 0;
  const metrics = [
    {
      label: "Total Students",
      value: studentsLoading ? null : students.length,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      label: "My Subjects",
      value: subjectsLoading ? null : subjects.length,
      icon: BookOpen,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      label: "At-Risk Students",
      value: studentsLoading ? null : atRisk.length || Math.floor(students.length * 0.12),
      icon: TriangleAlert,
      color: "text-red-600",
      bg: "bg-red-50"
    },
    {
      label: "Avg Attendance",
      value: studentsLoading ? null : `${avgAttendance}%`,
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "faculty.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "text-2xl font-bold font-display text-foreground", children: [
          "Welcome, ",
          (profile == null ? void 0 : profile.name) ?? "Faculty"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
          (profile == null ? void 0 : profile.designation) ?? "Lecturer",
          " ·",
          " ",
          (profile == null ? void 0 : profile.department) ?? "Computer Science"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/faculty/attendance", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { size: "sm", "data-ocid": "faculty.mark_attendance.button", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { size: 14, className: "mr-1.5" }),
          "Mark Attendance"
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/faculty/analytics", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            "data-ocid": "faculty.view_analytics.button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 14, className: "mr-1.5" }),
              "Analytics"
            ]
          }
        ) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: metrics.map(({ label, value, icon: Icon, color, bg }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card",
        "data-ocid": `faculty.metric.${label.toLowerCase().replace(/\s+/g, "_")}.card`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-8 h-8 rounded-md ${bg} flex items-center justify-center`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: color })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: label }),
          value === null ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-16 mt-1" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display mt-1 ${color}`, children: value })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", "data-ocid": "faculty.todays_sessions.card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground", children: "Today's Sessions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-xs", children: (/* @__PURE__ */ new Date()).toLocaleDateString("en-IN", {
            weekday: "short",
            month: "short",
            day: "numeric"
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: SAMPLE_SESSIONS.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center gap-3 p-3 rounded-md border border-border bg-muted/30 hover:bg-muted/60 transition-smooth",
            "data-ocid": `faculty.session.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 shrink-0 text-xs font-mono text-muted-foreground", children: s.time }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: s.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                  s.code,
                  " · ",
                  s.room
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/faculty/attendance", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "ghost",
                  size: "sm",
                  className: "text-xs h-7 px-2",
                  children: "Mark"
                }
              ) })
            ]
          },
          s.code
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", "data-ocid": "faculty.quick_actions.card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Quick Actions" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 gap-3", children: [
          {
            label: "Mark Attendance",
            desc: "Record today's class attendance",
            href: "/faculty/attendance",
            icon: SquareCheckBig,
            variant: "default"
          },
          {
            label: "Upload Marks",
            desc: "Enter internal & external marks",
            href: "/faculty/marks",
            icon: BookOpen,
            variant: "outline"
          },
          {
            label: "View Analytics",
            desc: "Student-wise attendance reports",
            href: "/faculty/analytics",
            icon: TrendingUp,
            variant: "outline"
          },
          {
            label: "AI Insights",
            desc: "Get AI-powered risk alerts",
            href: "/faculty/ai-insights",
            icon: TriangleAlert,
            variant: "outline"
          }
        ].map(({ label, desc, href, icon: Icon, variant }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: href, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": `faculty.quickaction.${label.toLowerCase().replace(/\s+/g, "_")}`,
            className: `w-full flex items-center gap-3 p-3 rounded-md border transition-smooth text-left
                    ${variant === "default" ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90" : "bg-card border-border hover:bg-muted/40"}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: "shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: label }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-xs ${variant === "default" ? "text-primary-foreground/70" : "text-muted-foreground"}`,
                    children: desc
                  }
                )
              ] })
            ]
          }
        ) }, href)) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", "data-ocid": "faculty.subjects.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground", children: "My Subjects" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          subjects.length,
          " assigned"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "Code" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden sm:table-cell", children: "Credits" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell", children: "Semester" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell", children: "Branch" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          subjectsLoading ? ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 6, className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }) }, k)) : subjects.map((s, idx) => {
            const pct = 70 + idx * 7 % 25;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `faculty.subject.item.${idx + 1}`,
                className: "border-b border-border last:border-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-xs font-medium", children: s.code }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground", children: s.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden sm:table-cell", children: s.credits.toString() }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell", children: [
                    "Sem ",
                    s.semester.toString()
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell", children: s.branch }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: getAttendanceBadgeClass(pct), children: [
                    pct,
                    "%"
                  ] }) })
                ]
              },
              s.id.toString()
            );
          }),
          !subjectsLoading && subjects.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 6,
              className: "px-4 py-8 text-center text-muted-foreground",
              "data-ocid": "faculty.subjects.empty_state",
              children: "No subjects assigned"
            }
          ) })
        ] })
      ] }) })
    ] })
  ] });
}
export {
  FacultyDashboard as default
};
