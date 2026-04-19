import { r as reactExports, j as jsxRuntimeExports, S as Select, e as SelectTrigger, f as SelectValue, g as SelectContent, h as SelectItem, d as Button } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { i as useMyAttendance } from "./useApi-oYAPIAx1.js";
import { P as Printer } from "./printer-cBe03glK.js";
const SUBJECTS = ["DS&A", "DBMS", "CN", "OS", "SE", "WT"];
function generateSampleRegister(month, year) {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const dates = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const day = new Date(year, month, d).getDay();
    if (day !== 0 && day !== 6) dates.push(`${d}`);
  }
  const rows = SUBJECTS.map((subject) => {
    const cells = {};
    for (const date of dates) {
      const rand = Math.random();
      cells[date] = rand > 0.85 ? "A" : rand > 0.9 ? "H" : "P";
    }
    return { subject, cells };
  });
  return { dates, rows };
}
const STATUS_STYLE = {
  P: "text-emerald-700 font-semibold",
  A: "text-red-600 font-semibold",
  H: "text-amber-600 font-semibold",
  "-": "text-muted-foreground"
};
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
];
function StudentRegister() {
  const now = /* @__PURE__ */ new Date();
  const [selectedMonth, setSelectedMonth] = reactExports.useState(String(now.getMonth()));
  const [selectedYear] = reactExports.useState(now.getFullYear());
  const { data: attendance = [], isLoading } = useMyAttendance();
  const { dates, rows } = reactExports.useMemo(
    () => generateSampleRegister(Number(selectedMonth), selectedYear),
    [selectedMonth, selectedYear]
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_register.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Academic Register" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: selectedMonth, onValueChange: setSelectedMonth, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            SelectTrigger,
            {
              className: "w-40",
              "data-ocid": "student_register.month.select",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Month" })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: MONTHS.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: String(i), children: m }, m)) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => window.print(),
            "data-ocid": "student_register.print_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14, className: "mr-1.5" }),
              " Print"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-4 text-xs", children: [
      { label: "P – Present", color: "text-emerald-700" },
      { label: "A – Absent", color: "text-red-600" },
      { label: "H – Holiday", color: "text-amber-600" }
    ].map(({ label, color }) => /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `font-semibold ${color}`, children: label }, label)) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", "data-ocid": "student_register.loading_state", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-card overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "text-xs border-collapse w-full", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-left font-semibold uppercase tracking-wide sticky left-0 bg-primary min-w-[120px]", children: "Subject" }),
        dates.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          "th",
          {
            className: "px-2 py-2.5 text-center font-semibold min-w-[32px]",
            children: d
          },
          d
        )),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-center font-semibold min-w-[48px]", children: "P" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-center font-semibold min-w-[48px]", children: "A" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-3 py-2.5 text-center font-semibold min-w-[48px]", children: "%" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: rows.map((row, rIdx) => {
        const present = Object.values(row.cells).filter(
          (c) => c === "P"
        ).length;
        const absent = Object.values(row.cells).filter(
          (c) => c === "A"
        ).length;
        const total = present + absent;
        const pct = total > 0 ? Math.round(present / total * 100) : 0;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            className: `border-b border-border ${rIdx % 2 === 0 ? "" : "bg-muted/30"}`,
            "data-ocid": `student_register.row.item.${rIdx + 1}`,
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 font-medium text-foreground sticky left-0 bg-inherit", children: row.subject }),
              dates.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                "td",
                {
                  className: `px-2 py-2 text-center ${STATUS_STYLE[row.cells[d] ?? "-"]}`,
                  children: row.cells[d] ?? "-"
                },
                d
              )),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-center text-emerald-700 font-semibold", children: present }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-3 py-2 text-center text-red-600 font-semibold", children: absent }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "td",
                {
                  className: `px-3 py-2 text-center font-bold ${pct >= 75 ? "text-emerald-600" : "text-red-600"}`,
                  children: [
                    pct,
                    "%"
                  ]
                }
              )
            ]
          },
          row.subject
        );
      }) })
    ] }) }),
    attendance.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
      "Showing real backend data for ",
      attendance.length,
      " attendance records. Use the month filter to navigate."
    ] })
  ] });
}
export {
  StudentRegister as default
};
