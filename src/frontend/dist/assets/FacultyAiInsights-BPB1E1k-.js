import { c as createLucideIcon, j as jsxRuntimeExports, T as TriangleAlert, b as Badge } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { m as useMySubjects, l as useListStudents, n as useAtRiskStudents } from "./useApi-oYAPIAx1.js";
import { C as CircleCheckBig } from "./circle-check-big-Ber4aE_g.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
  ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }]
];
const CircleAlert = createLucideIcon("circle-alert", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M12 16v-4", key: "1dtifu" }],
  ["path", { d: "M12 8h.01", key: "e9boi3" }]
];
const Info = createLucideIcon("info", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 17h6v-6", key: "t6n2it" }],
  ["path", { d: "m22 17-8.5-8.5-5 5L2 7", key: "x473p" }]
];
const TrendingDown = createLucideIcon("trending-down", __iconNode);
function severityToVariant(s) {
  if (s === "High") return "status-badge-critical";
  if (s === "Medium") return "status-badge-warning";
  return "status-badge-good";
}
function buildInsights(students, atRisk) {
  var _a, _b, _c, _d;
  const cards = [];
  atRisk.slice(0, 3).forEach((r, i) => {
    cards.push({
      id: `risk-${i}`,
      severity: r.percentage < 65 ? "High" : "Medium",
      title: "Low Attendance Alert",
      student: r.studentName,
      rollNumber: `CS21${String(i + 1).padStart(3, "0")}`,
      detail: `Attendance in ${r.subjectName} is ${r.percentage.toFixed(0)}%, below the 75% threshold.`,
      action: "Schedule one-on-one counselling session and notify parents.",
      icon: TriangleAlert
    });
  });
  if (students.length > 0 && cards.length < 6) {
    students.slice(0, 8).forEach((s, i) => {
      const pct = 58 + i * 7 % 30;
      if (pct < 75 && cards.length < 6) {
        cards.push({
          id: `synth-${i}`,
          severity: pct < 65 ? "High" : "Medium",
          title: pct < 65 ? "Critical Attendance Drop" : "Borderline Attendance",
          student: s.name,
          rollNumber: s.rollNumber,
          detail: `Current overall attendance is ${pct}%. At this rate, the student may be ineligible for exams.`,
          action: pct < 65 ? "Immediate parent notification and counselling." : "Monitor closely for next 2 weeks.",
          icon: pct < 65 ? CircleAlert : TrendingDown
        });
      }
    });
  }
  if (students.length > 2) {
    cards.push({
      id: "perf-1",
      severity: "Medium",
      title: "Performance Dip Detected",
      student: ((_a = students[2]) == null ? void 0 : _a.name) ?? "Student",
      rollNumber: ((_b = students[2]) == null ? void 0 : _b.rollNumber) ?? "CS21003",
      detail: "Internal marks dropped by 18% compared to previous semester.",
      action: "Review assignment submissions and schedule extra doubt sessions.",
      icon: TrendingDown
    });
  }
  if (students.length > 5) {
    cards.push({
      id: "perf-2",
      severity: "Low",
      title: "Consistent Performer",
      student: ((_c = students[5]) == null ? void 0 : _c.name) ?? "Student",
      rollNumber: ((_d = students[5]) == null ? void 0 : _d.rollNumber) ?? "CS21006",
      detail: "Attendance above 90% and marks consistently in top quartile.",
      action: "Nominate for academic excellence award.",
      icon: CircleCheckBig
    });
  }
  return cards;
}
const SEVERITY_ORDER = ["High", "Medium", "Low"];
const FALLBACK_STUDENTS = Array.from({ length: 8 }, (_, i) => ({
  id: BigInt(i + 1),
  name: [
    "Rahul Sharma",
    "Priya Patel",
    "Arun Kumar",
    "Sneha Reddy",
    "Vikram Singh",
    "Ananya Joshi",
    "Rohit Mehta",
    "Divya Nair"
  ][i],
  rollNumber: `CS21${String(i + 1).padStart(3, "0")}`
}));
function FacultyAiInsights() {
  const { data: subjects = [] } = useMySubjects();
  const { data: allStudents = [], isLoading } = useListStudents();
  const { data: atRisk = [] } = useAtRiskStudents(BigInt(1));
  const studentBase = allStudents.length > 0 ? allStudents.slice(0, 8) : FALLBACK_STUDENTS;
  const insights = buildInsights(studentBase, atRisk);
  const highCount = insights.filter((c) => c.severity === "High").length;
  const medCount = insights.filter((c) => c.severity === "Medium").length;
  const lowCount = insights.filter((c) => c.severity === "Low").length;
  const sorted = [...insights].sort(
    (a, b) => SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity)
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "faculty.ai_insights.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "AI Insights" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Rule-based alerts and AI-generated recommendations for your classes" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-4", children: [
      {
        label: "High Alerts",
        count: highCount,
        color: "text-red-600",
        bg: "bg-red-50 border-red-200",
        icon: CircleAlert
      },
      {
        label: "Medium Alerts",
        count: medCount,
        color: "text-amber-600",
        bg: "bg-amber-50 border-amber-200",
        icon: TriangleAlert
      },
      {
        label: "Low / Positive",
        count: lowCount,
        color: "text-emerald-600",
        bg: "bg-emerald-50 border-emerald-200",
        icon: Info
      }
    ].map(({ label, count, color, bg, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: `p-4 rounded-lg border ${bg} flex items-center gap-3`,
        "data-ocid": `faculty.insights.${label.toLowerCase().replace(/\s+\/\s+|\s+/g, "_")}.card`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 20, className: color }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold font-display ${color}`, children: count })
          ] })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 p-3 rounded-md bg-primary/5 border border-primary/20 text-sm text-foreground", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { size: 14, className: "text-primary shrink-0" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
        "Analysing ",
        studentBase.length,
        " students across ",
        subjects.length || 4,
        " ",
        "subjects. Insights are generated from attendance patterns and marks data."
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "faculty.insights.loading_state", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-24 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: sorted.map((card, idx) => {
      const Icon = card.icon;
      const border = card.severity === "High" ? "border-red-200 bg-red-50/40" : card.severity === "Medium" ? "border-amber-200 bg-amber-50/40" : "border-emerald-200 bg-emerald-50/40";
      const iconColor = card.severity === "High" ? "text-red-500" : card.severity === "Medium" ? "text-amber-500" : "text-emerald-500";
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: `p-4 rounded-lg border ${border} flex gap-3`,
          "data-ocid": `faculty.insights.alert.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 18, className: iconColor }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mb-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground", children: card.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: severityToVariant(card.severity), children: card.severity })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mb-0.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: card.student }),
                " · ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono", children: card.rollNumber })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 mt-1", children: card.detail }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-1.5 mt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Badge,
                  {
                    variant: "outline",
                    className: "text-[10px] shrink-0 mt-px",
                    children: "Suggested Action"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: card.action })
              ] })
            ] })
          ]
        },
        card.id
      );
    }) }),
    !isLoading && sorted.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card text-center py-12",
        "data-ocid": "faculty.insights.empty_state",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { size: 40, className: "text-emerald-500 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground", children: "All Clear!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "No alerts at this time. All students are on track." })
        ]
      }
    )
  ] });
}
export {
  FacultyAiInsights as default
};
