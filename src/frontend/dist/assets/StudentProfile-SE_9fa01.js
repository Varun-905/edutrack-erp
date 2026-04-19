import { c as createLucideIcon, j as jsxRuntimeExports, d as Button, U as User, B as BookOpen } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { u as useStudentProfile } from "./useApi-oYAPIAx1.js";
import { b as formatDate } from "./attendance-7B0TU1Of.js";
import { M as Mail, P as Phone } from "./phone-BEMBUroF.js";
import { C as Calendar } from "./calendar-GTPT4e0a.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
];
const SquarePen = createLucideIcon("square-pen", __iconNode);
function StudentProfile() {
  const { data: profile, isLoading } = useStudentProfile();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-4", "data-ocid": "student_profile.loading_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-48 w-full" })
    ] });
  }
  const name = (profile == null ? void 0 : profile.name) ?? "Rahul Sharma";
  const rollNo = (profile == null ? void 0 : profile.rollNumber) ?? "22B81A0501";
  const branch = (profile == null ? void 0 : profile.branch) ?? "Computer Science & Engineering";
  const year = (profile == null ? void 0 : profile.academicYear) ?? "2024-25";
  const email = (profile == null ? void 0 : profile.email) ?? "rahul.sharma@college.edu";
  const phone = (profile == null ? void 0 : profile.phone) ?? "+91 98765 43210";
  const enrollDate = (profile == null ? void 0 : profile.enrollmentDate) ? formatDate(profile.enrollmentDate) : "Aug 01, 2022";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_profile.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "My Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "outline",
          size: "sm",
          "data-ocid": "student_profile.edit_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(SquarePen, { size: 14, className: "mr-1.5" }),
            " Edit Profile"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row items-start sm:items-center gap-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-primary/10 border-4 border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 40, className: "text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold font-display text-foreground", children: name }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: branch }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-2 mt-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-badge-good", children: "Active Student" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary/10 text-primary text-xs font-semibold", children: year })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "section-divider" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        { label: "Roll Number", value: rollNo, icon: User },
        { label: "Email Address", value: email, icon: Mail },
        { label: "Phone Number", value: phone, icon: Phone },
        { label: "Branch / Department", value: branch, icon: BookOpen },
        { label: "Academic Year", value: year, icon: Calendar },
        { label: "Enrollment Date", value: enrollDate, icon: Calendar }
      ].map(({ label, value, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-3 p-4 rounded-md bg-muted/30 border border-border",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 15, className: "text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-medium", children: label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground mt-0.5", children: value })
            ] })
          ]
        },
        label
      )) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Academic Performance Summary" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-4", children: [
        { label: "CGPA", value: "8.40", color: "text-emerald-600" },
        { label: "Current Semester", value: "5", color: "text-blue-600" },
        { label: "Attendance", value: "83%", color: "text-amber-600" },
        { label: "Backlogs", value: "0", color: "text-emerald-600" }
      ].map(({ label, value, color }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "text-center p-4 rounded-md border border-border bg-background",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-3xl font-bold font-display ${color}`, children: value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: label })
          ]
        },
        label
      )) })
    ] })
  ] });
}
export {
  StudentProfile as default
};
