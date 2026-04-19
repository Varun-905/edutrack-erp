import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, d as Button, i as Label, I as Input } from "./index-DMYoSv5f.js";
import { l as useListStudents, p as useListFaculty, q as useListSubjects, o as useListClasses } from "./useApi-oYAPIAx1.js";
import { P as Printer } from "./printer-cBe03glK.js";
import { D as Download } from "./download-PvuDYv6I.js";
import { R as ResponsiveContainer, T as Tooltip, L as Legend, B as Bar, C as Cell } from "./generateCategoricalChart-Ci71-yYI.js";
import { B as BarChart, C as CartesianGrid, X as XAxis, Y as YAxis } from "./BarChart-a88LoX0Y.js";
import { P as PieChart, a as Pie } from "./PieChart-B8REiwrd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z", key: "1rqfz7" }],
  ["path", { d: "M14 2v4a2 2 0 0 0 2 2h4", key: "tnqrlb" }],
  ["path", { d: "M10 9H8", key: "b1mrlr" }],
  ["path", { d: "M16 13H8", key: "t4e002" }],
  ["path", { d: "M16 17H8", key: "z1uh3a" }]
];
const FileText = createLucideIcon("file-text", __iconNode);
const COLORS = ["#16a34a", "#2563eb", "#d97706", "#7c3aed", "#0891b2"];
const SAMPLE_ATTENDANCE = [
  { subject: "CS301", present: 85, absent: 15 },
  { subject: "CS302", present: 78, absent: 22 },
  { subject: "CS303", present: 92, absent: 8 },
  { subject: "CS304", present: 68, absent: 32 },
  { subject: "CS305", present: 74, absent: 26 },
  { subject: "CS306", present: 88, absent: 12 }
];
const CGPA_DISTRIBUTION = [
  { range: "9-10 (O)", count: 18 },
  { range: "8-9 (A+)", count: 42 },
  { range: "7-8 (A)", count: 56 },
  { range: "6-7 (B+)", count: 38 },
  { range: "5-6 (B)", count: 22 },
  { range: "<5 (C)", count: 9 }
];
function AdminReports() {
  const { data: students = [] } = useListStudents();
  const { data: faculty = [] } = useListFaculty();
  const { data: subjects = [] } = useListSubjects();
  const { data: classes = [] } = useListClasses();
  const [fromDate, setFromDate] = reactExports.useState("2024-01-01");
  const [toDate, setToDate] = reactExports.useState("2024-06-30");
  const [selectedClass, setSelectedClass] = reactExports.useState("");
  const [reportGenerated, setReportGenerated] = reactExports.useState(true);
  const branchData = Object.entries(
    students.reduce((acc, s) => {
      acc[s.branch] = (acc[s.branch] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));
  const atRisk = Math.round(students.length * 0.18);
  const avgAttendance = 79;
  const handleExportCSV = () => {
    const rows = [
      ["Subject", "Present %", "Absent %"],
      ...SAMPLE_ATTENDANCE.map((r) => [r.subject, r.present, r.absent])
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "attendance_report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "admin.reports.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Reports" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Academic analytics and system reports" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "gap-2",
            onClick: () => window.print(),
            "data-ocid": "admin.reports.print_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 15 }),
              "Export PDF"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            className: "gap-2",
            onClick: handleExportCSV,
            "data-ocid": "admin.reports.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 15 }),
              "Export CSV"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "grid grid-cols-2 lg:grid-cols-4 gap-4",
        "data-ocid": "admin.reports.summary.card",
        children: [
          {
            label: "Total Students",
            value: students.length,
            color: "text-blue-600",
            bg: "bg-blue-50"
          },
          {
            label: "Active Faculty",
            value: faculty.length,
            color: "text-purple-600",
            bg: "bg-purple-50"
          },
          {
            label: "Avg Attendance",
            value: `${avgAttendance}%`,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
          },
          {
            label: "At-Risk Students",
            value: atRisk,
            color: "text-red-600",
            bg: "bg-red-50"
          }
        ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold font-display mt-1 ${color}`, children: value })
        ] }, label))
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card space-y-5",
        "data-ocid": "admin.reports.attendance.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { size: 18, className: "text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground text-lg", children: "Attendance Report" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 items-end p-4 rounded-lg bg-muted/30 border border-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rep-from", children: "From Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "rep-from",
                  type: "date",
                  value: fromDate,
                  onChange: (e) => setFromDate(e.target.value),
                  className: "w-44 bg-card",
                  "data-ocid": "admin.reports.from_date_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rep-to", children: "To Date" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "rep-to",
                  type: "date",
                  value: toDate,
                  onChange: (e) => setToDate(e.target.value),
                  className: "w-44 bg-card",
                  "data-ocid": "admin.reports.to_date_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "rep-class", children: "Class" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "select",
                {
                  id: "rep-class",
                  value: selectedClass,
                  onChange: (e) => setSelectedClass(e.target.value),
                  className: "h-9 w-44 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
                  "data-ocid": "admin.reports.class_select",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "All Classes" }),
                    classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: c.id.toString(), children: c.name }, c.id.toString()))
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                onClick: () => setReportGenerated(true),
                "data-ocid": "admin.reports.generate_button",
                children: "Generate Report"
              }
            )
          ] }),
          reportGenerated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground mb-3", children: "Subject-wise Attendance (%)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 240, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                BarChart,
                {
                  data: SAMPLE_ATTENDANCE,
                  barSize: 28,
                  margin: { top: 5, right: 20, bottom: 5, left: 0 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      CartesianGrid,
                      {
                        strokeDasharray: "3 3",
                        stroke: "oklch(var(--border))"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(XAxis, { dataKey: "subject", tick: { fontSize: 11 } }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { domain: [0, 100], tick: { fontSize: 11 }, unit: "%" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { formatter: (v) => [`${v}%`, ""] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Legend, {}),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Bar,
                      {
                        dataKey: "present",
                        name: "Present %",
                        fill: "oklch(0.42 0.18 141)",
                        radius: [3, 3, 0, 0]
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Bar,
                      {
                        dataKey: "absent",
                        name: "Absent %",
                        fill: "oklch(0.55 0.22 25)",
                        radius: [3, 3, 0, 0]
                      }
                    )
                  ]
                }
              ) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground mb-3", children: "Summary Table" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Subject" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Total Classes" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Present %" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Absent %" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Status" })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: SAMPLE_ATTENDANCE.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "tr",
                  {
                    "data-ocid": `admin.reports.attendance.item.${idx + 1}`,
                    className: "border-b border-border last:border-0",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-xs font-medium", children: row.subject }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: "60" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "span",
                        {
                          className: row.present >= 75 ? "text-emerald-600 font-semibold" : "text-red-600 font-semibold",
                          children: [
                            row.present,
                            "%"
                          ]
                        }
                      ) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2.5 text-center text-muted-foreground", children: [
                        row.absent,
                        "%"
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: row.present >= 75 ? "status-badge-good" : "status-badge-critical",
                          children: row.present >= 75 ? "Satisfactory" : "Below Threshold"
                        }
                      ) })
                    ]
                  },
                  row.subject
                )) })
              ] }) })
            ] })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
        "data-ocid": "admin.reports.performance.section",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "CGPA Distribution" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 220, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              BarChart,
              {
                data: CGPA_DISTRIBUTION,
                barSize: 32,
                margin: { top: 5, right: 10, bottom: 25, left: 0 },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CartesianGrid,
                    {
                      strokeDasharray: "3 3",
                      stroke: "oklch(var(--border))"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    XAxis,
                    {
                      dataKey: "range",
                      tick: { fontSize: 9 },
                      angle: -20,
                      textAnchor: "end"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(YAxis, { tick: { fontSize: 11 } }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, {}),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Bar, { dataKey: "count", name: "Students", radius: [3, 3, 0, 0], children: CGPA_DISTRIBUTION.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: COLORS[i % COLORS.length] }, entry.range)) })
                ]
              }
            ) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Branch Enrollment" }),
            branchData.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 160, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Pie,
                  {
                    data: branchData,
                    cx: "50%",
                    cy: "50%",
                    innerRadius: 40,
                    outerRadius: 65,
                    paddingAngle: 3,
                    dataKey: "value",
                    children: branchData.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Cell, { fill: COLORS[i % COLORS.length] }, entry.name))
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { formatter: (v) => [`${v} students`, ""] })
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-1.5 mt-2", children: branchData.map(({ name, value }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-center justify-between text-xs",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "span",
                        {
                          className: "w-2.5 h-2.5 rounded-full shrink-0",
                          style: { backgroundColor: COLORS[i % COLORS.length] }
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: name })
                    ] }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground font-medium", children: [
                      value,
                      " (",
                      Math.round(value / Math.max(students.length, 1) * 100),
                      "%)"
                    ] })
                  ]
                },
                name
              )) })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3 mt-2", children: [
              { label: "Total Students", value: students.length },
              { label: "Active Faculty", value: faculty.length },
              { label: "Subjects Offered", value: subjects.length },
              { label: "Classes / Sections", value: classes.length }
            ].map(({ label, value }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex items-center justify-between py-2 border-b border-border last:border-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-muted-foreground", children: label }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: value })
                ]
              },
              label
            )) })
          ] })
        ]
      }
    )
  ] });
}
export {
  AdminReports as default
};
