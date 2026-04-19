import { c as createLucideIcon, U as User, a as CalendarDays, B as BookOpen, j as jsxRuntimeExports, b as Badge } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { k as useFacultyProfile, m as useMySubjects } from "./useApi-oYAPIAx1.js";
import { b as formatDate } from "./attendance-7B0TU1Of.js";
import { B as Building2 } from "./building-2-lpQmzmZ9.js";
import { M as Mail, P as Phone } from "./phone-BEMBUroF.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode);
function FacultyProfile() {
  const { data: profile, isLoading } = useFacultyProfile();
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const display = profile ?? {
    id: BigInt(1),
    name: "Dr. Kavitha Reddy",
    designation: "Associate Professor",
    department: "Computer Science & Engineering",
    email: "kavitha.reddy@college.edu",
    phone: "+91 98765 43210",
    subjectExpertise: ["Data Structures", "Algorithms", "Machine Learning"],
    assignedClassIds: [BigInt(1), BigInt(2)],
    joinDate: BigInt(16094592e11)
  };
  const infoRows = [
    { icon: User, label: "Full Name", value: display.name },
    { icon: Briefcase, label: "Designation", value: display.designation },
    { icon: Building2, label: "Department", value: display.department },
    { icon: Mail, label: "Email", value: display.email },
    { icon: Phone, label: "Phone", value: display.phone },
    {
      icon: CalendarDays,
      label: "Joined",
      value: display.joinDate ? formatDate(display.joinDate) : "—"
    },
    {
      icon: BookOpen,
      label: "Assigned Classes",
      value: `${display.assignedClassIds.length} class${display.assignedClassIds.length !== 1 ? "es" : ""}`
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "faculty.profile.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "My Profile" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Your faculty details and subject assignments" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card flex flex-col items-center text-center",
          "data-ocid": "faculty.profile.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-primary/10 border-4 border-primary/20 flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { size: 36, className: "text-primary" }) }),
            isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-40 mb-2" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32 mb-1" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-xl font-bold font-display text-foreground", children: display.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: display.designation }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-primary font-medium mt-0.5", children: display.department })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 border-t border-border w-full pt-4 text-left", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2", children: "Expertise" }),
              display.subjectExpertise.map((exp) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  variant: "outline",
                  className: "mr-1.5 mb-1 text-xs",
                  children: exp
                },
                exp
              ))
            ] })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card lg:col-span-2",
          "data-ocid": "faculty.profile.details.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Faculty Information" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsx("table", { className: "striped-table w-full text-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: infoRows.map(({ icon: Icon, label, value }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "tr",
              {
                className: "border-b border-border last:border-0",
                "data-ocid": `faculty.profile.field.${idx + 1}`,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 w-1/3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { size: 14, className: "shrink-0" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold uppercase tracking-wide", children: label })
                  ] }) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-32" }) : value })
                ]
              },
              label
            )) }) }) })
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", "data-ocid": "faculty.profile.subjects.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Assigned Subjects" }),
      subjectsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k)) }) : subjects.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "p",
        {
          className: "text-muted-foreground text-sm",
          "data-ocid": "faculty.profile.subjects.empty_state",
          children: "No subjects assigned yet."
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3", children: subjects.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "p-3 rounded-md border border-border bg-muted/30 hover:bg-muted/60 transition-smooth",
          "data-ocid": `faculty.profile.subject.item.${idx + 1}`,
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-xs font-bold text-primary", children: s.code }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "outline", className: "text-[10px] ml-auto", children: [
                s.credits.toString(),
                " Credits"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: s.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
              "Sem ",
              s.semester.toString(),
              " · ",
              s.branch
            ] })
          ]
        },
        s.id.toString()
      )) })
    ] })
  ] });
}
export {
  FacultyProfile as default
};
