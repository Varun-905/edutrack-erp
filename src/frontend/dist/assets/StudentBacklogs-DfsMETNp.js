import { j as jsxRuntimeExports } from "./index-DMYoSv5f.js";
import { a as useAttendanceSummary, e as useMarks } from "./useApi-oYAPIAx1.js";
import { C as CircleCheckBig } from "./circle-check-big-Ber4aE_g.js";
const SAMPLE_BACKLOGS = [
  {
    id: 1n,
    subjectId: 7n,
    subjectName: "Engineering Mathematics II",
    semester: 3n,
    totalMarks: 32,
    grade: "F",
    internalMarks: 12,
    externalMarks: 20,
    academicYear: "2023-24",
    studentId: 1n
  }
];
function StudentBacklogs() {
  const { data: summary = [] } = useAttendanceSummary();
  const { data: marks = [] } = useMarks();
  const backlogs = marks.length > 0 ? marks.filter((m) => m.grade === "F") : SAMPLE_BACKLOGS;
  const atRiskSubjects = summary.filter((s) => s.isAtRisk);
  const allClear = backlogs.length === 0 && atRiskSubjects.length === 0 && marks.length > 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_backlogs.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Backlogs" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
      {
        label: "Failed Subjects",
        value: String(backlogs.length),
        color: backlogs.length > 0 ? "text-red-600" : "text-emerald-600"
      },
      {
        label: "Attendance At-Risk",
        value: String(atRiskSubjects.length),
        color: atRiskSubjects.length > 0 ? "text-amber-600" : "text-emerald-600"
      },
      {
        label: "Pending Exams",
        value: String(backlogs.length),
        color: backlogs.length > 0 ? "text-red-600" : "text-emerald-600"
      },
      {
        label: "Cleared",
        value: marks.length > 0 ? String(marks.length - backlogs.length) : "0",
        color: "text-emerald-600"
      }
    ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display ${color}`, children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 uppercase tracking-wide", children: label })
    ] }, label)) }),
    backlogs.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Failed Subjects (Arrears)" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Semester" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "Internal" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "External" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Grade" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: backlogs.map((m, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0",
            "data-ocid": `student_backlogs.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground font-mono text-xs", children: idx + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground", children: "subjectName" in m ? m.subjectName : `Subject #${m.subjectId.toString()}` }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2.5 text-center text-muted-foreground", children: [
                "Sem ",
                m.semester.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center hidden sm:table-cell", children: m.internalMarks.toFixed(0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center hidden sm:table-cell", children: m.externalMarks.toFixed(0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center font-semibold", children: m.totalMarks.toFixed(0) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-red-600 font-bold", children: m.grade }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-badge-critical", children: "Arrear" }) })
            ]
          },
          m.id.toString()
        )) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Action Required:" }),
        " You have ",
        backlogs.length,
        " backlog subject",
        backlogs.length > 1 ? "s" : "",
        ". Register for supplementary examinations through the Exam Cell before the deadline."
      ] })
    ] }),
    atRiskSubjects.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Attendance At-Risk Subjects" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-3", children: atRiskSubjects.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-4 rounded-md border border-amber-200 bg-amber-50",
          "data-ocid": `student_backlogs.atrisk.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: s.subjectName }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-amber-700 font-bold text-lg mt-1", children: [
              s.percentage.toFixed(1),
              "%"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-amber-600 mt-1", children: [
              s.attendedClasses.toString(),
              " attended /",
              " ",
              s.totalClasses.toString(),
              " held — need 75% to be eligible"
            ] })
          ]
        },
        s.subjectId.toString()
      )) })
    ] }),
    allClear && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card text-center py-12",
        "data-ocid": "student_backlogs.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 48, className: "text-emerald-600 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-emerald-600 font-bold text-lg", children: "No Backlogs!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "You have no failed subjects or attendance issues. Keep it up!" })
        ]
      }
    )
  ] });
}
export {
  StudentBacklogs as default
};
