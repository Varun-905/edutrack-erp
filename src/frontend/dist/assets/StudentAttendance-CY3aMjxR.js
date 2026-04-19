import { j as jsxRuntimeExports, T as TriangleAlert } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { A as AIChatbot } from "./AIChatbot-DUSWzLNj.js";
import { a as useAttendanceSummary, f as useAttendancePredictions } from "./useApi-oYAPIAx1.js";
import { g as getAttendanceBadgeClass, a as getAttendanceLabel } from "./attendance-7B0TU1Of.js";
import { C as CircleCheckBig } from "./circle-check-big-Ber4aE_g.js";
import "./x-HDWJ8ttk.js";
const SAMPLE_SUMMARY = [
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
const SAMPLE_PREDICTIONS = [
  {
    subjectId: 4n,
    subjectName: "Operating Systems",
    currentPercentage: 71.4,
    predictedPercentage: 73.2,
    classesNeededFor75: 6n,
    currentAttended: 30n,
    currentTotal: 42n,
    recommendation: "Attend all remaining 6 classes consecutively to reach 75%.",
    studentId: 1n
  }
];
function StudentAttendance() {
  const { data: summary = [], isLoading } = useAttendanceSummary();
  const { data: predictions = [] } = useAttendancePredictions();
  const displaySummary = summary.length > 0 ? summary : SAMPLE_SUMMARY;
  const displayPredictions = predictions.length > 0 ? predictions : SAMPLE_PREDICTIONS;
  const overallPct = displaySummary.reduce((s, a) => s + a.percentage, 0) / Math.max(displaySummary.length, 1);
  const atRiskCount = displaySummary.filter((s) => s.isAtRisk).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_attendance.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Attendance" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
      {
        label: "Overall %",
        value: `${Math.round(overallPct)}%`,
        color: overallPct >= 75 ? "text-emerald-600" : "text-red-600"
      },
      {
        label: "Subjects",
        value: String(displaySummary.length),
        color: "text-foreground"
      },
      {
        label: "At Risk",
        value: String(atRiskCount),
        color: atRiskCount > 0 ? "text-red-600" : "text-emerald-600"
      },
      {
        label: "Safe",
        value: String(displaySummary.length - atRiskCount),
        color: "text-emerald-600"
      }
    ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display ${color}`, children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 uppercase tracking-wide", children: label })
    ] }, label)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Subject-wise Attendance" }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "space-y-2",
          "data-ocid": "student_attendance.table.loading_state",
          children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "H (Held)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "A (Attended)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "%" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden sm:table-cell", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell", children: "Risk" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: displaySummary.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0",
            "data-ocid": `student_attendance.row.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground", children: row.subjectName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground", children: row.totalClasses.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground", children: row.attendedClasses.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: getAttendanceBadgeClass(row.percentage), children: [
                row.percentage.toFixed(1),
                "%"
              ] }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center hidden sm:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: row.percentage >= 75 ? "text-emerald-600 font-medium" : "text-red-600 font-medium",
                  children: getAttendanceLabel(row.percentage)
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center hidden md:table-cell", children: row.isAtRisk ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-red-500 text-xs font-medium", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 12 }),
                " At Risk"
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1 text-emerald-600 text-xs font-medium", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 12 }),
                " Safe"
              ] }) })
            ]
          },
          row.subjectId.toString()
        )) })
      ] }) })
    ] }),
    displayPredictions.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card",
        "data-ocid": "student_attendance.predictions.card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { size: 16, className: "text-amber-600" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground", children: "Attendance Predictions & Alerts" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: displayPredictions.map((p, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "p-4 rounded-md border border-amber-200 bg-amber-50",
              "data-ocid": `student_attendance.prediction.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: p.subjectName }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-6 mt-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Current" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-xl text-red-600", children: [
                      p.currentPercentage.toFixed(1),
                      "%"
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Predicted" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-bold text-xl text-blue-600", children: [
                      p.predictedPercentage.toFixed(1),
                      "%"
                    ] })
                  ] }),
                  Number(p.classesNeededFor75) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Need for 75%" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-xl text-amber-600", children: p.classesNeededFor75.toString() })
                  ] })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-xs text-muted-foreground border-t border-amber-200 pt-2", children: p.recommendation })
              ]
            },
            p.subjectId.toString()
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AIChatbot, {})
  ] });
}
export {
  StudentAttendance as default
};
