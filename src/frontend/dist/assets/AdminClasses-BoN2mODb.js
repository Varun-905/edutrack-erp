import { r as reactExports, j as jsxRuntimeExports, d as Button, i as Label, I as Input } from "./index-DMYoSv5f.js";
import { P as Plus, a as Pen, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-DBMRKevQ.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { o as useListClasses } from "./useApi-oYAPIAx1.js";
import { X } from "./x-HDWJ8ttk.js";
const EMPTY_FORM = {
  name: "",
  year: "1",
  semester: "1",
  branch: ""
};
const BRANCHES = ["CSE", "ECE", "EEE", "MECH", "CIVIL", "IT", "AIDS", "AIML"];
function AdminClasses() {
  const { data: classes = [], isLoading } = useListClasses();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [localOverrides, setLocalOverrides] = reactExports.useState({});
  const [localDeleted, setLocalDeleted] = reactExports.useState(/* @__PURE__ */ new Set());
  const [localAdded, setLocalAdded] = reactExports.useState([]);
  const allClasses = [
    ...classes.filter((c) => !localDeleted.has(c.id.toString())).map((c) => {
      const ov = localOverrides[c.id.toString()];
      return ov ? {
        ...c,
        name: ov.name,
        year: BigInt(ov.year),
        semester: BigInt(ov.semester),
        branch: ov.branch
      } : c;
    }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      branch: f.branch,
      semester: BigInt(f.semester),
      name: f.name,
      year: BigInt(f.year),
      subjectIds: [],
      assignedFacultyIds: [],
      enrolledStudentIds: []
    }))
  ];
  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };
  const openEdit = (c) => {
    setEditing(c);
    setForm({
      name: c.name,
      year: c.year.toString(),
      semester: c.semester.toString(),
      branch: c.branch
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "admin.classes.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Classes" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage class sections and academic groups" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "gap-2",
          "data-ocid": "admin.classes.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            "Add Class"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-card", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Class Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "Year" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell", children: "Semester" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "Branch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Students" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden lg:table-cell", children: "Faculty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden lg:table-cell", children: "Subjects" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        allClasses.map((c, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `admin.class.item.${idx + 1}`,
            className: "border-b border-border last:border-0 hover:bg-primary/5 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: c.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden sm:table-cell", children: c.year.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell", children: [
                "Sem ",
                c.semester.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden sm:table-cell", children: c.branch }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center font-semibold text-foreground", children: c.enrolledStudentIds.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden lg:table-cell", children: c.assignedFacultyIds.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden lg:table-cell", children: c.subjectIds.length }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => openEdit(c),
                    className: "p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth",
                    "aria-label": "Edit class",
                    "data-ocid": `admin.class.edit_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 13 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setDeleteTarget(c),
                    className: "p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth",
                    "aria-label": "Delete class",
                    "data-ocid": `admin.class.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                  }
                )
              ] }) })
            ]
          },
          c.id.toString()
        )),
        allClasses.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 8,
            className: "px-4 py-10 text-center text-muted-foreground",
            "data-ocid": "admin.classes.empty_state",
            children: "No classes configured"
          }
        ) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: modalOpen, onOpenChange: setModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-md", "data-ocid": "admin.classes.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editing ? "Edit Class" : "Add Class" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cls-name", children: "Class Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "cls-name",
              placeholder: "e.g. CSE-A, 3rd Year A",
              value: form.name,
              onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
              "data-ocid": "admin.classes.name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cls-year", children: "Academic Year" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "cls-year",
              value: form.year,
              onChange: (e) => setForm((f) => ({ ...f, year: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.classes.year_select",
              children: ["1", "2", "3", "4"].map((y) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: y, children: [
                "Year ",
                y
              ] }, y))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cls-sem", children: "Semester" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "cls-sem",
              value: form.semester,
              onChange: (e) => setForm((f) => ({ ...f, semester: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.classes.semester_select",
              children: ["1", "2", "3", "4", "5", "6", "7", "8"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: s, children: [
                "Semester ",
                s
              ] }, s))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "col-span-2 space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "cls-branch", children: "Branch" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "cls-branch",
              value: form.branch,
              onChange: (e) => setForm((f) => ({ ...f, branch: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.classes.branch_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select branch" }),
                BRANCHES.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b))
              ]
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
            "data-ocid": "admin.classes.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: !form.name,
            "data-ocid": "admin.classes.submit_button",
            children: editing ? "Save Changes" : "Add Class"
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
            "data-ocid": "admin.classes.delete_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Delete Class?" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Delete class ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteTarget == null ? void 0 : deleteTarget.name }),
                "? All associated data will be removed."
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setDeleteTarget(null),
                    "data-ocid": "admin.classes.delete_cancel_button",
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
                    "data-ocid": "admin.classes.delete_confirm_button",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 14, className: "mr-1" }),
                      "Delete"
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
  AdminClasses as default
};
