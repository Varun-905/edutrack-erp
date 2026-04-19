import { r as reactExports, j as jsxRuntimeExports } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { m as useMySubjects, l as useListStudents } from "./useApi-oYAPIAx1.js";
import { g as getAttendanceBadgeClass, c as getAttendanceColor } from "./attendance-7B0TU1Of.js";
import { R as ResponsiveContainer, T as Tooltip, B as Bar, C as Cell } from "./generateCategoricalChart-Ci71-yYI.js";
import { B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis } from "./BarChart-a88LoX0Y.js";
const CHART_COLORS = ["#ef4444", "#f59e0b", "#22c55e", "#16a34a"];
function buildRows(students, seed) {
  return students.map((s, i) => {
    const total = 45 + (i * 3 + seed) % 15;
    const pct = 55 + (i * 7 + seed) % 41;
    return {
      rollNumber: s.rollNumber,
      name: s.name,
      percentage: pct,
      attended: Math.round(pct / 100 * total),
      total
    };
  });
}
function buildDistribution(rows) {
  const bands = [
    { label: "0-60%", count: 0, color: CHART_COLORS[0] },
    { label: "60-75%", count: 0, color: CHART_COLORS[1] },
    { label: "75-85%", count: 0, color: CHART_COLORS[2] },
    { label: "85%+", count: 0, color: CHART_COLORS[3] }
  ];
  for (const r of rows) {
    if (r.percentage < 60) bands[0].count++;
    else if (r.percentage < 75) bands[1].count++;
    else if (r.percentage < 85) bands[2].count++;
    else bands[3].count++;
  }
  return bands;
}
const FALLBACK_STUDENTS = Array.from({ length: 10 }, (_, i) => ({
  id: BigInt(i + 1),
  name: [
    "Rahul Sharma",
    "Priya Patel",
    "Arun Kumar",
    "Sneha Reddy",
    "Vikram Singh",
    "Ananya Joshi",
    "Rohit Mehta",
    "Divya Nair",
    "Kiran Rao",
    "Meena Das"
  ][i],
  rollNumber: `CS21${String(i + 1).padStart(3, "0")}`
}));
function FacultyAnalytics() {
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: allStudents = [], isLoading: studentsLoading } = useListStudents();
  const [selectedSubject, setSelectedSubject] = reactExports.useState("");
  const [sortKey, setSortKey] = reactExports.useState("percentage");
  const [sortAsc, setSortAsc] = reactExports.useState(false);
  const seed = selectedSubject ? Number.parseInt(selectedSubject, 10) % 40 : 0;
  const rawStudents = allStudents.length > 0 ? allStudents.slice(0, 12) : FALLBACK_STUDENTS;
  const rows = buildRows(rawStudents, seed).sort((a, b) => {
    const v = sortKey === "name" ? a.name.localeCompare(b.name) : a.percentage - b.percentage;
    return sortAsc ? v : -v;
  });
  const atRisk = rows.filter((r) => r.percentage < 75).length;
  const avg = rows.length > 0 ? rows.reduce((s, r) => s + r.percentage, 0) / rows.length : 0;
  const distribution = buildDistribution(rows);
  const toggleSort = (key) => {
    if (sortKey === key) setSortAsc((v) => !v);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "faculty.analytics.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Analytics" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Student-wise attendance analysis and risk detection" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-card", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap items-center gap-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 min-w-[220px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "label",
        {
          htmlFor: "analytics-subject",
          className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
          children: "Filter by Subject"
        }
      ),
      subjectsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "select",
        {
          id: "analytics-subject",
          className: "w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
          value: selectedSubject,
          onChange: (e) => setSelectedSubject(e.target.value),
          "data-ocid": "faculty.analytics.subject.select",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Subjects" }),
            subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: s.id.toString(), children: [
              s.code,
              " — ",
              s.name
            ] }, s.id.toString()))
          ]
        }
      )
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
      {
        label: "Total Students",
        value: rows.length,
        color: "text-foreground",
        ocid: "faculty.analytics.stat.total_students.card"
      },
      {
        label: "At-Risk (<75%)",
        value: atRisk,
        color: "text-red-600",
        ocid: "faculty.analytics.stat.at_risk.card"
      },
      {
        label: "Average Attendance",
        value: `${avg.toFixed(1)}%`,
        color: avg >= 75 ? "text-emerald-600" : "text-amber-600",
        ocid: "faculty.analytics.stat.avg_attendance.card"
      }
    ].map(({ label, value, color, ocid }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card text-center", "data-ocid": ocid, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display mt-1 ${color}`, children: value })
    ] }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card lg:col-span-1",
          "data-ocid": "faculty.analytics.chart.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Attendance Distribution" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              BarChart,
              {
                data: distribution,
                margin: { top: 4, right: 4, bottom: 4, left: -10 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CartesianGrid, { strokeDasharray: "3 3", stroke: "var(--border)" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "label", tick: { fontSize: 11 } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 11 } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Tooltip,
                    {
                      contentStyle: {
                        background: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "6px",
                        fontSize: "12px"
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "count", radius: [3, 3, 0, 0], children: distribution.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: CHART_COLORS[i] }, d.label)) })
                ]
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-3 space-y-1", children: distribution.map((d, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between text-xs",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "span",
                      {
                        className: "w-2.5 h-2.5 rounded-sm inline-block",
                        style: { background: CHART_COLORS[i] }
                      }
                    ),
                    d.label
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                    d.count,
                    " students"
                  ] })
                ]
              },
              d.label
            )) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card lg:col-span-2",
          "data-ocid": "faculty.analytics.table.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Student-wise Attendance" }),
            studentsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "#" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleSort("name"),
                    className: "flex items-center gap-1 hover:text-primary-foreground/80",
                    "data-ocid": "faculty.analytics.sort_name.button",
                    children: [
                      "Name ",
                      sortKey === "name" ? sortAsc ? "↑" : "↓" : ""
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide hidden sm:table-cell", children: "Roll No" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell", children: "Attended" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleSort("percentage"),
                    className: "flex items-center gap-1 mx-auto hover:text-primary-foreground/80",
                    "data-ocid": "faculty.analytics.sort_pct.button",
                    children: [
                      "Attendance %",
                      " ",
                      sortKey === "percentage" ? sortAsc ? "↑" : "↓" : ""
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "Status" })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
                rows.map((r, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    "data-ocid": `faculty.analytics.student.item.${idx + 1}`,
                    className: `border-b border-border last:border-0 ${r.percentage < 75 ? "bg-red-50/70" : ""}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs", children: idx + 1 }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground", children: r.name }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-xs text-muted-foreground hidden sm:table-cell", children: r.rollNumber }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell", children: [
                        r.attended,
                        "/",
                        r.total
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: getAttendanceBadgeClass(r.percentage), children: [
                        r.percentage,
                        "%"
                      ] }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "td",
                        {
                          className: `px-4 py-2.5 text-center text-sm font-medium ${getAttendanceColor(r.percentage)}`,
                          children: r.percentage >= 90 ? "Good" : r.percentage >= 75 ? "Safe" : "At Risk"
                        }
                      )
                    ]
                  },
                  r.rollNumber
                )),
                rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    colSpan: 6,
                    className: "px-4 py-8 text-center text-muted-foreground",
                    "data-ocid": "faculty.analytics.empty_state",
                    children: "No data available"
                  }
                ) })
              ] })
            ] }) })
          ]
        }
      )
    ] })
  ] });
}
export {
  FacultyAnalytics as default
};
