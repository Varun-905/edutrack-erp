import { r as reactExports, j as jsxRuntimeExports, I as Input, d as Button, b as Badge, i as Label } from "./index-DMYoSv5f.js";
import { P as Plus, a as Pen, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-DBMRKevQ.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { p as useListFaculty } from "./useApi-oYAPIAx1.js";
import { S as Search } from "./search-euZvAXo5.js";
import { X } from "./x-HDWJ8ttk.js";
const EMPTY_FORM = {
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  subjectExpertise: ""
};
const DEPARTMENTS = [
  "CSE",
  "ECE",
  "EEE",
  "MECH",
  "CIVIL",
  "IT",
  "Mathematics",
  "Physics",
  "English"
];
const DESIGNATIONS = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Senior Lecturer",
  "Lecturer"
];
const PAGE_SIZE = 8;
function AdminFaculty() {
  const { data: faculty = [], isLoading } = useListFaculty();
  const [search, setSearch] = reactExports.useState("");
  const [page, setPage] = reactExports.useState(1);
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [localOverrides, setLocalOverrides] = reactExports.useState({});
  const [localDeleted, setLocalDeleted] = reactExports.useState(/* @__PURE__ */ new Set());
  const [localAdded, setLocalAdded] = reactExports.useState([]);
  const allFaculty = [
    ...faculty.filter((f) => !localDeleted.has(f.id.toString())).map((f) => {
      const ov = localOverrides[f.id.toString()];
      return ov ? {
        ...f,
        ...ov,
        subjectExpertise: ov.subjectExpertise.split(",").map((s) => s.trim()).filter(Boolean)
      } : f;
    }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      name: f.name,
      email: f.email,
      phone: f.phone,
      department: f.department,
      designation: f.designation,
      subjectExpertise: f.subjectExpertise.split(",").map((s) => s.trim()).filter(Boolean),
      joinDate: BigInt(0),
      assignedClassIds: [],
      principalId: { __principal__: "" }
    }))
  ].filter((f) => {
    const q = search.toLowerCase();
    return f.name.toLowerCase().includes(q) || f.department.toLowerCase().includes(q) || f.email.toLowerCase().includes(q);
  });
  const totalPages = Math.max(1, Math.ceil(allFaculty.length / PAGE_SIZE));
  const paginated = allFaculty.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };
  const openEdit = (f) => {
    setEditing(f);
    setForm({
      name: f.name,
      email: f.email,
      phone: f.phone,
      department: f.department,
      designation: f.designation,
      subjectExpertise: f.subjectExpertise.join(", ")
    });
    setModalOpen(true);
  };
  const handleSave = () => {
    if (!form.name) return;
    if (editing && editing.id >= BigInt(0)) {
      setLocalOverrides((prev) => ({ ...prev, [editing.id.toString()]: form }));
    } else if (editing) {
      const idx = -Number(editing.id) - 1;
      setLocalAdded((prev) => {
        const next = [...prev];
        next[idx] = form;
        return next;
      });
    } else {
      setLocalAdded((prev) => [...prev, form]);
    }
    setModalOpen(false);
    setPage(1);
  };
  const handleDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.id >= BigInt(0)) {
      setLocalDeleted((prev) => new Set(prev).add(deleteTarget.id.toString()));
    } else {
      const idx = -Number(deleteTarget.id) - 1;
      setLocalAdded((prev) => prev.filter((_, i) => i !== idx));
    }
    setDeleteTarget(null);
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "admin.faculty.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Faculty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage faculty members" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full sm:w-64", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Search,
            {
              size: 14,
              className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              placeholder: "Search faculty...",
              value: search,
              onChange: (e) => {
                setSearch(e.target.value);
                setPage(1);
              },
              className: "pl-9 bg-card",
              "data-ocid": "admin.faculty.search_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            onClick: openAdd,
            className: "gap-2",
            "data-ocid": "admin.faculty.add_button",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
              "Add Faculty"
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-card", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden sm:table-cell", children: "Designation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell", children: "Department" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden lg:table-cell", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden xl:table-cell", children: "Subjects" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Actions" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          paginated.map((f, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `admin.faculty.item.${(page - 1) * PAGE_SIZE + idx + 1}`,
              className: "border-b border-border last:border-0 hover:bg-primary/5 transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: f.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground hidden sm:table-cell", children: f.designation }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground hidden md:table-cell", children: f.department }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs hidden lg:table-cell", children: f.email }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 hidden xl:table-cell", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-1", children: [
                  f.subjectExpertise.slice(0, 2).map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Badge,
                    {
                      variant: "outline",
                      className: "text-[10px]",
                      children: s
                    },
                    s
                  )),
                  f.subjectExpertise.length > 2 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-[10px]", children: [
                    "+",
                    f.subjectExpertise.length - 2
                  ] })
                ] }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => openEdit(f),
                      className: "p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth",
                      "aria-label": "Edit faculty",
                      "data-ocid": `admin.faculty.edit_button.${(page - 1) * PAGE_SIZE + idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 13 })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "button",
                    {
                      type: "button",
                      onClick: () => setDeleteTarget(f),
                      className: "p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth",
                      "aria-label": "Delete faculty",
                      "data-ocid": `admin.faculty.delete_button.${(page - 1) * PAGE_SIZE + idx + 1}`,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                    }
                  )
                ] }) })
              ]
            },
            f.id.toString()
          )),
          allFaculty.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 6,
              className: "px-4 py-10 text-center text-muted-foreground",
              "data-ocid": "admin.faculty.empty_state",
              children: "No faculty found"
            }
          ) })
        ] })
      ] }) }),
      totalPages > 1 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mt-4 pt-4 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
          "Showing",
          " ",
          Math.min((page - 1) * PAGE_SIZE + 1, allFaculty.length),
          "–",
          Math.min(page * PAGE_SIZE, allFaculty.length),
          " of",
          " ",
          allFaculty.length
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setPage((p) => p - 1),
              disabled: page === 1,
              "data-ocid": "admin.faculty.pagination_prev",
              children: "Previous"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground px-2", children: [
            page,
            " / ",
            totalPages
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setPage((p) => p + 1),
              disabled: page === totalPages,
              "data-ocid": "admin.faculty.pagination_next",
              children: "Next"
            }
          )
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: modalOpen, onOpenChange: setModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "admin.faculty.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editing ? "Edit Faculty" : "Add Faculty Member" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "f-name", children: "Full Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "f-name",
              placeholder: "Dr. Faculty Name",
              value: form.name,
              onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
              "data-ocid": "admin.faculty.name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "f-email", children: "Email" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "f-email",
              type: "email",
              placeholder: "faculty@hitam.org",
              value: form.email,
              onChange: (e) => setForm((f) => ({ ...f, email: e.target.value })),
              "data-ocid": "admin.faculty.email_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "f-phone", children: "Phone" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "f-phone",
              placeholder: "+91 XXXXX XXXXX",
              value: form.phone,
              onChange: (e) => setForm((f) => ({ ...f, phone: e.target.value })),
              "data-ocid": "admin.faculty.phone_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "f-dept", children: "Department" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "f-dept",
              value: form.department,
              onChange: (e) => setForm((f) => ({ ...f, department: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.faculty.department_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select department" }),
                DEPARTMENTS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: d }, d))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "f-desig", children: "Designation" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "f-desig",
              value: form.designation,
              onChange: (e) => setForm((f) => ({ ...f, designation: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.faculty.designation_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select designation" }),
                DESIGNATIONS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: d, children: d }, d))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "f-subj", children: "Subject Expertise (comma-separated)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "f-subj",
              placeholder: "Data Structures, Algorithms, DBMS",
              value: form.subjectExpertise,
              onChange: (e) => setForm((f) => ({ ...f, subjectExpertise: e.target.value })),
              "data-ocid": "admin.faculty.subjects_input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setModalOpen(false),
            "data-ocid": "admin.faculty.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: !form.name,
            "data-ocid": "admin.faculty.submit_button",
            children: editing ? "Save Changes" : "Add Faculty"
          }
        )
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!deleteTarget,
        onOpenChange: (o) => !o && setDeleteTarget(null),
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          DialogContent,
          {
            className: "max-w-sm",
            "data-ocid": "admin.faculty.delete_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Remove Faculty Member?" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Remove ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteTarget == null ? void 0 : deleteTarget.name }),
                " from the system?"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setDeleteTarget(null),
                    "data-ocid": "admin.faculty.delete_cancel_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 14, className: "mr-1" }),
                      "Cancel"
                    ]
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "destructive",
                    onClick: handleDelete,
                    "data-ocid": "admin.faculty.delete_confirm_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14, className: "mr-1" }),
                      "Remove"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    )
  ] });
}
export {
  AdminFaculty as default
};
