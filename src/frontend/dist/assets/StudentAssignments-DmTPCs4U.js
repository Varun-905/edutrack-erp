import { j as jsxRuntimeExports } from "./index-DMYoSv5f.js";
const SAMPLE_ASSIGNMENTS = [
  {
    id: "a1",
    subject: "Data Structures & Algorithms",
    code: "CS301",
    title: "Binary Tree Implementation in C++",
    due: "Jan 25, 2025",
    status: "Pending",
    priority: "High"
  },
  {
    id: "a2",
    subject: "Database Management Systems",
    code: "CS302",
    title: "ER Diagram – Library Management",
    due: "Jan 28, 2025",
    status: "Submitted",
    priority: "Medium"
  },
  {
    id: "a3",
    subject: "Operating Systems",
    code: "CS303",
    title: "Process Scheduling Simulation Report",
    due: "Feb 5, 2025",
    status: "Pending",
    priority: "High"
  },
  {
    id: "a4",
    subject: "Computer Networks",
    code: "CS304",
    title: "TCP/IP Protocol Stack Analysis",
    due: "Feb 10, 2025",
    status: "Graded",
    priority: "Low"
  },
  {
    id: "a5",
    subject: "Software Engineering",
    code: "CS305",
    title: "Software Requirement Specification (SRS)",
    due: "Feb 15, 2025",
    status: "Pending",
    priority: "Medium"
  }
];
const STATUS_STYLE = {
  Pending: "status-badge-warning",
  Submitted: "status-badge-good",
  Graded: "status-badge-good",
  Overdue: "status-badge-critical"
};
const PRIORITY_STYLE = {
  High: "text-red-600 font-semibold",
  Medium: "text-amber-600 font-semibold",
  Low: "text-emerald-600 font-semibold"
};
function StudentAssignments() {
  const pending = SAMPLE_ASSIGNMENTS.filter(
    (a) => a.status === "Pending"
  ).length;
  const submitted = SAMPLE_ASSIGNMENTS.filter(
    (a) => a.status !== "Pending"
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_assignments.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Assignments" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
      {
        label: "Total",
        value: SAMPLE_ASSIGNMENTS.length,
        color: "text-foreground"
      },
      { label: "Pending", value: pending, color: "text-amber-600" },
      {
        label: "Submitted / Graded",
        value: submitted,
        color: "text-emerald-600"
      }
    ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display ${color}`, children: value }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 uppercase tracking-wide", children: label })
    ] }, label)) }),
    pending > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 font-medium", children: [
      "⏰ You have ",
      pending,
      " assignment",
      pending > 1 ? "s" : "",
      " pending — submit before the due date to avoid penalties."
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "All Assignments" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Subject" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Title" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "Due Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell", children: "Priority" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: SAMPLE_ASSIGNMENTS.map((a, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: "border-b border-border last:border-0",
            "data-ocid": `student_assignments.item.${idx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground font-mono text-xs", children: idx + 1 }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium text-foreground", children: a.subject }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: a.code })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", children: a.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center text-muted-foreground text-xs hidden sm:table-cell", children: a.due }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center hidden md:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-xs ${PRIORITY_STYLE[a.priority] ?? "text-foreground"}`,
                  children: a.priority
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: STATUS_STYLE[a.status] ?? "status-badge-warning",
                  children: a.status
                }
              ) })
            ]
          },
          a.id
        )) })
      ] }) })
    ] })
  ] });
}
export {
  StudentAssignments as default
};
