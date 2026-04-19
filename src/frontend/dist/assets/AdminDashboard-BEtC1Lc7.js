import { c as createLucideIcon, G as GraduationCap, k as Users, B as BookOpen, T as TriangleAlert, n as School, j as jsxRuntimeExports } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { l as useListStudents, p as useListFaculty, q as useListSubjects, o as useListClasses } from "./useApi-oYAPIAx1.js";
import { T as TrendingUp } from "./trending-up-DSm7YsQn.js";
import { R as ResponsiveContainer, C as Cell, T as Tooltip } from "./generateCategoricalChart-Ci71-yYI.js";
import { P as PieChart, a as Pie } from "./PieChart-B8REiwrd.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",
      key: "169zse"
    }
  ]
];
const Activity = createLucideIcon("activity", __iconNode);
const BRANCH_COLORS = ["#16a34a", "#2563eb", "#d97706", "#7c3aed", "#0891b2"];
function AdminDashboard() {
  const { data: students = [], isLoading: sLoad } = useListStudents();
  const { data: faculty = [], isLoading: fLoad } = useListFaculty();
  const { data: subjects = [] } = useListSubjects();
  const { data: classes = [] } = useListClasses();
  const atRiskCount = Math.round(students.length * 0.18);
  const metrics = [
    {
      label: "Total Students",
      value: students.length,
      icon: GraduationCap,
      color: "text-blue-600",
      bg: "bg-blue-50",
      loading: sLoad
    },
    {
      label: "Faculty Members",
      value: faculty.length,
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50",
      loading: fLoad
    },
    {
      label: "Total Subjects",
      value: subjects.length,
      icon: BookOpen,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      loading: false
    },
    {
      label: "At-Risk Students",
      value: atRiskCount,
      icon: TriangleAlert,
      color: "text-red-600",
      bg: "bg-red-50",
      loading: sLoad
    }
  ];
  const branchData = Object.entries(
    students.reduce((acc, s) => {
      acc[s.branch] = (acc[s.branch] ?? 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));
  const systemStatus = [
    { label: "Total Classes", value: classes.length, icon: School },
    { label: "Subjects Offered", value: subjects.length, icon: BookOpen },
    { label: "Active Sessions", value: faculty.length, icon: Activity },
    { label: "Growth This Year", value: "+12%", icon: TrendingUp }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "admin.dashboard.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Admin Dashboard" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Overview of HITAM ERP system statistics" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium", children: "Academic Year 2023–24" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 lg:grid-cols-4 gap-4", children: metrics.map(({ label, value, icon: Icon, color, bg, loading }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "data-card flex flex-col gap-3",
        "data-ocid": `admin.metric.${label.toLowerCase().replace(/[\s-]+/g, "_")}.card`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium uppercase tracking-wide", children: label }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `p-2 rounded-lg ${bg}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 16, className: color }) })
          ] }),
          loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-16" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display ${color}`, children: value })
        ]
      },
      label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card xl:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Recent Students" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Roll No" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden sm:table-cell", children: "Branch" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell", children: "Year" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            sLoad ? ["a", "b", "c", "d", "e"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 4, className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }) }, k)) : students.slice(0, 6).map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `admin.recent_student.item.${idx + 1}`,
                className: "border-b border-border last:border-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-xs", children: s.rollNumber }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: s.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground hidden sm:table-cell", children: s.branch }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground hidden md:table-cell", children: s.academicYear })
                ]
              },
              s.id.toString()
            )),
            !sLoad && students.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 4,
                className: "px-4 py-8 text-center text-muted-foreground",
                "data-ocid": "admin.students.empty_state",
                children: "No students enrolled yet"
              }
            ) })
          ] })
        ] }) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card flex flex-col", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Branch Distribution" }),
        branchData.length > 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ResponsiveContainer, { width: "100%", height: 160, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(PieChart, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Pie,
              {
                data: branchData,
                cx: "50%",
                cy: "50%",
                innerRadius: 45,
                outerRadius: 70,
                paddingAngle: 3,
                dataKey: "value",
                children: branchData.map((entry, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Cell,
                  {
                    fill: BRANCH_COLORS[i % BRANCH_COLORS.length]
                  },
                  entry.name
                ))
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Tooltip, { formatter: (v) => [`${v} students`, ""] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-2 space-y-1.5", children: branchData.map(({ name, value }, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between text-xs",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: "w-2.5 h-2.5 rounded-full shrink-0",
                      style: {
                        backgroundColor: BRANCH_COLORS[i % BRANCH_COLORS.length]
                      }
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground truncate max-w-[100px]", children: name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-medium", children: value })
              ]
            },
            name
          )) })
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          "p",
          {
            className: "text-sm text-muted-foreground text-center py-8",
            "data-ocid": "admin.branch.empty_state",
            children: "No student data available"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 xl:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "System Status" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: systemStatus.map(({ label, value, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex items-center justify-between py-2 border-b border-border last:border-0",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: label })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground text-sm", children: value })
            ]
          },
          label
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card xl:col-span-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Faculty Overview" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Name" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden sm:table-cell", children: "Designation" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell", children: "Department" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
            fLoad ? ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 3, className: "px-4 py-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }) }, k)) : faculty.slice(0, 5).map((f, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                "data-ocid": `admin.recent_faculty.item.${idx + 1}`,
                className: "border-b border-border last:border-0",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: f.name }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground hidden sm:table-cell", children: f.designation }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground hidden md:table-cell", children: f.department })
                ]
              },
              f.id.toString()
            )),
            !fLoad && faculty.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "td",
              {
                colSpan: 3,
                className: "px-4 py-8 text-center text-muted-foreground",
                "data-ocid": "admin.faculty.empty_state",
                children: "No faculty added yet"
              }
            ) })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}
export {
  AdminDashboard as default
};
