import { F as FeeStatus, j as jsxRuntimeExports, d as Button } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { c as useFees } from "./useApi-oYAPIAx1.js";
import { f as formatCurrency, b as formatDate } from "./attendance-7B0TU1Of.js";
import { P as Printer } from "./printer-cBe03glK.js";
import { D as Download } from "./download-PvuDYv6I.js";
const STATUS_STYLE = {
  [FeeStatus.paid]: "status-badge-good",
  [FeeStatus.pending]: "status-badge-warning",
  [FeeStatus.overdue]: "status-badge-critical",
  [FeeStatus.partial]: "status-badge-warning"
};
const SAMPLE_FEES = [
  {
    id: 1n,
    description: "Tuition Fee – Semester 5",
    semester: 5n,
    totalAmount: 45e3,
    paidAmount: 45e3,
    dueAmount: 0,
    status: FeeStatus.paid,
    dueDate: BigInt(Date.parse("2024-07-15") * 1e6),
    academicYear: "2024-25",
    studentId: 1n,
    paymentDate: BigInt(Date.parse("2024-07-10") * 1e6)
  },
  {
    id: 2n,
    description: "Lab Fee – Semester 5",
    semester: 5n,
    totalAmount: 8500,
    paidAmount: 8500,
    dueAmount: 0,
    status: FeeStatus.paid,
    dueDate: BigInt(Date.parse("2024-07-15") * 1e6),
    academicYear: "2024-25",
    studentId: 1n,
    paymentDate: BigInt(Date.parse("2024-07-12") * 1e6)
  },
  {
    id: 3n,
    description: "Tuition Fee – Semester 6",
    semester: 6n,
    totalAmount: 45e3,
    paidAmount: 26500,
    dueAmount: 18500,
    status: FeeStatus.partial,
    dueDate: BigInt(Date.parse("2025-01-15") * 1e6),
    academicYear: "2024-25",
    studentId: 1n
  },
  {
    id: 4n,
    description: "Examination Fee – Semester 6",
    semester: 6n,
    totalAmount: 2500,
    paidAmount: 0,
    dueAmount: 2500,
    status: FeeStatus.pending,
    dueDate: BigInt(Date.parse("2025-02-01") * 1e6),
    academicYear: "2024-25",
    studentId: 1n
  },
  {
    id: 5n,
    description: "Transport Fee – Semester 6",
    semester: 6n,
    totalAmount: 12e3,
    paidAmount: 0,
    dueAmount: 12e3,
    status: FeeStatus.overdue,
    dueDate: BigInt(Date.parse("2024-12-01") * 1e6),
    academicYear: "2024-25",
    studentId: 1n
  }
];
function StudentFees() {
  const { data: fees = [], isLoading } = useFees();
  const displayFees = fees.length > 0 ? fees : SAMPLE_FEES;
  const totalAmount = displayFees.reduce((s, f) => s + f.totalAmount, 0);
  const totalPaid = displayFees.reduce((s, f) => s + f.paidAmount, 0);
  const totalDue = displayFees.reduce((s, f) => s + f.dueAmount, 0);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "student_fees.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Fee Details" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            onClick: () => window.print(),
            "data-ocid": "student_fees.print_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Printer, { size: 14, className: "mr-1.5" }),
              " Print"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "outline",
            size: "sm",
            "data-ocid": "student_fees.export_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { size: 14, className: "mr-1.5" }),
              " Export"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card text-center",
          "data-ocid": "student_fees.total.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Total Fees" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground mt-1", children: formatCurrency(totalAmount) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card text-center",
          "data-ocid": "student_fees.paid.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Paid" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-emerald-600 mt-1", children: formatCurrency(totalPaid) })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "data-card text-center",
          "data-ocid": "student_fees.due.card",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground uppercase tracking-wide", children: "Due" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `text-2xl font-bold mt-1 ${totalDue > 0 ? "text-red-600" : "text-emerald-600"}`,
                children: formatCurrency(totalDue)
              }
            )
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold text-foreground mb-4", children: "Fee Records" }),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "space-y-2",
          "data-ocid": "student_fees.table.loading_state",
          children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, k))
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Description" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "Semester" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-right text-xs uppercase", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-right text-xs uppercase", children: "Paid" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-right text-xs uppercase", children: "Due" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell", children: "Due Date" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Status" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          displayFees.map((fee, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              className: "border-b border-border last:border-0",
              "data-ocid": `student_fees.item.${idx + 1}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground", children: fee.description }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-center text-muted-foreground hidden sm:table-cell", children: [
                  "Sem ",
                  fee.semester.toString()
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono text-foreground", children: formatCurrency(fee.totalAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono text-emerald-600", children: formatCurrency(fee.paidAmount) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "td",
                  {
                    className: `px-4 py-3 text-right font-mono font-semibold ${fee.dueAmount > 0 ? "text-red-600" : "text-emerald-600"}`,
                    children: formatCurrency(fee.dueAmount)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center text-muted-foreground text-xs hidden md:table-cell", children: formatDate(fee.dueDate) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: STATUS_STYLE[fee.status], children: fee.status }) })
              ]
            },
            fee.id.toString()
          )),
          displayFees.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 7,
              className: "px-4 py-8 text-center text-muted-foreground",
              "data-ocid": "student_fees.empty_state",
              children: "No fee records found"
            }
          ) })
        ] }),
        displayFees.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tfoot", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-muted/40 font-semibold border-t-2 border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-foreground", colSpan: 2, children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono", children: formatCurrency(totalAmount) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-right font-mono text-emerald-600", children: formatCurrency(totalPaid) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              className: `px-4 py-3 text-right font-mono ${totalDue > 0 ? "text-red-600" : "text-emerald-600"}`,
              children: formatCurrency(totalDue)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "hidden md:table-cell" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("td", {})
        ] }) })
      ] }) })
    ] })
  ] });
}
export {
  StudentFees as default
};
