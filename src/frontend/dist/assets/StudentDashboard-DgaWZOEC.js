import { j as jsxRuntimeExports, B as BookOpen, C as CreditCard, a as CalendarDays, T as TriangleAlert, L as Link, E as EventType, b as Badge } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { A as AIChatbot } from "./AIChatbot-DUSWzLNj.js";
import { u as useStudentProfile, a as useAttendanceSummary, b as useCGPA, c as useFees, d as useUpcomingEvents, e as useMarks } from "./useApi-oYAPIAx1.js";
import { f as formatCurrency, g as getAttendanceBadgeClass, a as getAttendanceLabel } from "./attendance-7B0TU1Of.js";
import { T as TrendingUp } from "./trending-up-DSm7YsQn.js";
import "./x-HDWJ8ttk.js";
const SAMPLE_SUBJECTS = [
  {
    subjectName: "Data Structures & Algorithms",
    subjectId: 1n,
    totalClasses: 45n,
    attendedClasses: 42n,
    percentage: 93.3,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo"
  },
  {
    subjectName: "Database Management Systems",
    subjectId: 2n,
    totalClasses: 40n,
    attendedClasses: 35n,
    percentage: 87.5,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo"
  },
  {
    subjectName: "Computer Networks",
    subjectId: 3n,
    totalClasses: 38n,
    attendedClasses: 30n,
    percentage: 78.9,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo"
  },
  {
    subjectName: "Operating Systems",
    subjectId: 4n,
    totalClasses: 42n,
    attendedClasses: 30n,
    percentage: 71.4,
    isAtRisk: true,
    studentId: 1n,
    studentName: "Demo"
  },
  {
    subjectName: "Software Engineering",
    subjectId: 5n,
    totalClasses: 36n,
    attendedClasses: 32n,
    percentage: 88.9,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo"
  },
  {
    subjectName: "Web Technologies",
    subjectId: 6n,
    totalClasses: 34n,
    attendedClasses: 26n,
    percentage: 76.5,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo"
  }
];
const SAMPLE_SCHEDULE = [
  { time: "09:00 AM", code: "CS301", title: "Data Structures & Algorithms" },
  { time: "11:00 AM", code: "CS302", title: "Database Management Systems" },
  { time: "02:00 PM", code: "CS304", title: "Computer Networks" }
];
const EVENT_TYPE_COLORS = {
  [EventType.academic]: "bg-blue-100 text-blue-700",
  [EventType.cultural]: "bg-purple-100 text-purple-700",
  [EventType.sports]: "bg-emerald-100 text-emerald-700",
  [EventType.social]: "bg-amber-100 text-amber-700",
  [EventType.other]: "bg-muted text-muted-foreground"
};
function StudentDashboard() {
  var _a;
  const { data: profile, isLoading: profileLoading } = useStudentProfile();
  const { data: attendance = [], isLoading: attLoading } = useAttendanceSummary();
  const { data: cgpa, isLoading: cgpaLoading } = useCGPA(BigInt(5), "2024-25");
  const { data: fees = [] } = useFees();
  const { data: events = [] } = useUpcomingEvents();
  const { data: marks = [] } = useMarks();
  const displayAttendance = attendance.length > 0 ? attendance : SAMPLE_SUBJECTS;
  const totalDue = fees.reduce((s, f) => s + f.dueAmount, 0) || 18500;
  const overallPct = displayAttendance.reduce((s, a) => s + a.percentage, 0) / Math.max(displayAttendance.length, 1);
  const atRisk = displayAttendance.filter((s) => s.isAtRisk);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-primary px-6 py-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-bold text-primary-foreground", children: profileLoading ? "Loading…" : `Welcome back, ${(profile == null ? void 0 : profile.name) ?? "Rahul Sharma"} 👋` }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-primary-foreground/75 text-sm mt-0.5", children: [
          (profile == null ? void 0 : profile.rollNumber) ?? "22B81A0501",
          " •",
          " ",
          (profile == null ? void 0 : profile.branch) ?? "Computer Science & Engineering",
          " •",
          " ",
          (profile == null ? void 0 : profile.academicYear) ?? "2024-25"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        BookOpen,
        {
          size: 36,
          className: "text-primary-foreground/30 hidden md:block"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 xl:grid-cols-4 gap-4", children: [
      {
        icon: TrendingUp,
        label: "Overall Attendance",
        value: `${Math.round(overallPct)}%`,
        sub: overallPct >= 75 ? "Eligible for exams" : "⚠ Below 75%",
        color: overallPct >= 75 ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700",
        id: "student_dashboard.attendance.card"
      },
      {
        icon: BookOpen,
        label: "CGPA",
        value: cgpaLoading ? "…" : ((_a = cgpa == null ? void 0 : cgpa.cgpa) == null ? void 0 : _a.toFixed(2)) ?? "8.40",
        sub: "Semester 5 · 2024-25",
        color: "bg-blue-100 text-blue-700",
        id: "student_dashboard.cgpa.card"
      },
      {
        icon: CreditCard,
        label: "Fees Due",
        value: formatCurrency(totalDue),
        sub: "Due by Dec 31, 2024",
        color: totalDue > 0 ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700",
        id: "student_dashboard.fees.card"
      },
      {
        icon: CalendarDays,
        label: "Upcoming Events",
        value: String(events.length || 3),
        sub: "This month",
        color: "bg-purple-100 text-purple-700",
        id: "student_dashboard.events.card"
      }
    ].map(({ icon: Icon, label, value, sub, color, id }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card flex items-start gap-4",
        "data-ocid": id,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${color}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20 })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground leading-tight mt-0.5", children: value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: sub })
          ] })
        ]
      },
      label
    )) }),
    atRisk.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3",
        "data-ocid": "student_dashboard.at_risk.panel",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 18, className: "text-red-600 shrink-0 mt-0.5" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-semibold text-red-700", children: [
              "Attendance Alert — ",
              atRisk.length,
              " subject",
              atRisk.length > 1 ? "s" : "",
              " below 75%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-red-600 mt-0.5", children: [
              atRisk.map((s) => s.subjectName).join(", "),
              " — risk of exam disqualification."
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Today's Schedule" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/student/calendar",
              className: "text-xs text-primary hover:underline",
              "data-ocid": "student_dashboard.schedule.view_all_link",
              children: "View All"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: SAMPLE_SCHEDULE.map((s, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex items-center gap-3 p-2.5 rounded-md border ${i === 0 ? "border-primary/30 bg-primary/5" : "border-border bg-muted/20"}`,
            "data-ocid": `student_dashboard.schedule.item.${i + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground w-16 shrink-0", children: s.time }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-0.5 h-8 bg-primary/30 rounded shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: s.code }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: s.title })
              ] })
            ]
          },
          s.code
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card lg:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Current Course Attendance" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Link,
            {
              to: "/student/attendance",
              className: "text-xs text-primary hover:underline",
              "data-ocid": "student_dashboard.attendance.view_all_link",
              children: "View All"
            }
          )
        ] }),
        attLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "space-y-2",
            "data-ocid": "student_dashboard.attendance.loading_state",
            children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k))
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-left text-xs uppercase tracking-wide", children: "Subject" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-center text-xs uppercase tracking-wide", children: "H" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-center text-xs uppercase tracking-wide", children: "A" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-center text-xs uppercase tracking-wide", children: "%" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-center text-xs uppercase tracking-wide hidden sm:table-cell", children: "Status" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: displayAttendance.slice(0, 6).map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border last:border-0",
              "data-ocid": `student_dashboard.attendance.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium text-foreground truncate max-w-[200px]", children: row.subjectName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-center text-muted-foreground", children: row.totalClasses.toString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-center text-muted-foreground", children: row.attendedClasses.toString() }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "span",
                  {
                    className: getAttendanceBadgeClass(row.percentage),
                    children: [
                      Math.round(row.percentage),
                      "%"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-center hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: row.percentage >= 90 ? "text-emerald-600" : row.percentage >= 75 ? "text-amber-600" : "text-red-600",
                    children: getAttendanceLabel(row.percentage)
                  }
                ) })
              ]
            },
            row.subjectId.toString()
          )) })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-2 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card",
          "data-ocid": "student_dashboard.upcoming_events.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Upcoming Events" }),
            events.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [
              {
                title: "Mid-Semester Examinations",
                date: "Jan 15, 2025",
                type: EventType.academic
              },
              {
                title: "Annual Tech Fest – TechVision 2025",
                date: "Jan 22, 2025",
                type: EventType.cultural
              },
              {
                title: "Sports Day – Inter-Branch Tournament",
                date: "Feb 1, 2025",
                type: EventType.sports
              }
            ].map((ev, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-3 p-3 rounded-md bg-muted/30 border border-border",
                "data-ocid": `student_dashboard.event.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-9 h-9 rounded-md bg-primary/10 flex flex-col items-center justify-center shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-primary font-bold", children: ev.date.split(" ")[0] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-primary leading-none", children: ev.date.split(" ")[1].replace(",", "") })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: ev.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[10px] px-1.5 py-0.5 rounded font-medium ${EVENT_TYPE_COLORS[ev.type]}`,
                        children: ev.type
                      }
                    )
                  ] })
                ]
              },
              ev.title
            )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: events.slice(0, 3).map((ev, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-start gap-3 p-3 rounded-md bg-muted/30 border border-border",
                "data-ocid": `student_dashboard.event.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "w-9 h-9 rounded-md bg-primary/10 flex flex-col items-center justify-center shrink-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-primary font-bold uppercase", children: new Date(
                      Number(ev.date / BigInt(1e6))
                    ).toLocaleString("en", { month: "short" }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-bold text-primary leading-none", children: new Date(Number(ev.date / BigInt(1e6))).getDate() })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground truncate", children: ev.title }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: `text-[10px] px-1.5 py-0.5 rounded font-medium ${EVENT_TYPE_COLORS[ev.eventType] ?? ""}`,
                        children: ev.eventType
                      }
                    )
                  ] })
                ]
              },
              ev.id.toString()
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card",
          "data-ocid": "student_dashboard.recent_marks.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Recent Marks" }),
            marks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: [
              {
                subject: "Data Structures & Algorithms",
                internal: 28,
                external: 68,
                total: 96,
                grade: "O"
              },
              {
                subject: "Database Management Systems",
                internal: 25,
                external: 60,
                total: 85,
                grade: "A+"
              },
              {
                subject: "Computer Networks",
                internal: 22,
                external: 55,
                total: 77,
                grade: "A"
              },
              {
                subject: "Operating Systems",
                internal: 20,
                external: 48,
                total: 68,
                grade: "B+"
              }
            ].map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between p-3 rounded-md bg-muted/30 border border-border",
                "data-ocid": `student_dashboard.mark.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: m.subject }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Int: ",
                      m.internal,
                      " · Ext: ",
                      m.external
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground", children: [
                      m.total,
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-xs", children: "/100" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[10px]", children: m.grade })
                  ] })
                ]
              },
              m.subject
            )) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: marks.slice(0, 4).map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between p-3 rounded-md bg-muted/30 border border-border",
                "data-ocid": `student_dashboard.mark.item.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm font-medium text-foreground", children: [
                      "Subject #",
                      m.subjectId.toString()
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                      "Sem ",
                      m.semester.toString(),
                      " · ",
                      m.academicYear
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-right", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-foreground", children: [
                      m.totalMarks.toFixed(0),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal text-xs", children: "/100" })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: "text-[10px]", children: m.grade })
                  ] })
                ]
              },
              m.id.toString()
            )) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AIChatbot, {})
  ] });
}
export {
  StudentDashboard as default
};
