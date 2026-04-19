import { r as reactExports, j as jsxRuntimeExports, d as Button, i as Label, I as Input } from "./index-DMYoSv5f.js";
import { P as Plus, a as Pen, T as Trash2, D as Dialog, b as DialogContent, c as DialogHeader, d as DialogTitle } from "./dialog-DBMRKevQ.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { q as useListSubjects, p as useListFaculty } from "./useApi-oYAPIAx1.js";
import { X } from "./x-HDWJ8ttk.js";
const EMPTY_FORM = {
  code: "",
  name: "",
  credits: "3",
  semester: "1",
  branch: "",
  facultyId: ""
};
const BRANCHES = ["CSE", "ECE", "EEE", "MECH", "CIVIL", "IT", "AIDS", "AIML"];
function AdminSubjects() {
  const { data: subjects = [], isLoading } = useListSubjects();
  const { data: faculty = [] } = useListFaculty();
  const [modalOpen, setModalOpen] = reactExports.useState(false);
  const [editing, setEditing] = reactExports.useState(null);
  const [form, setForm] = reactExports.useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = reactExports.useState(null);
  const [localOverrides, setLocalOverrides] = reactExports.useState({});
  const [localDeleted, setLocalDeleted] = reactExports.useState(/* @__PURE__ */ new Set());
  const [localAdded, setLocalAdded] = reactExports.useState([]);
  const allSubjects = [
    ...subjects.filter((s) => !localDeleted.has(s.id.toString())).map((s) => {
      const ov = localOverrides[s.id.toString()];
      return ov ? {
        ...s,
        credits: BigInt(ov.credits),
        semester: BigInt(ov.semester),
        code: ov.code,
        name: ov.name,
        branch: ov.branch
      } : s;
    }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      facultyId: BigInt(f.facultyId || "0"),
      branch: f.branch,
      credits: BigInt(f.credits || "3"),
      semester: BigInt(f.semester || "1"),
      code: f.code,
      name: f.name
    }))
  ];
  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };
  const openEdit = (s) => {
    setEditing(s);
    setForm({
      code: s.code,
      name: s.name,
      credits: s.credits.toString(),
      semester: s.semester.toString(),
      branch: s.branch,
      facultyId: s.facultyId.toString()
    });
    setModalOpen(true);
  };
  const handleSave = () => {
    if (!form.code || !form.name) return;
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
  const getFacultyName = (id) => {
    var _a;
    return ((_a = faculty.find((f) => f.id === id)) == null ? void 0 : _a.name) ?? "—";
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "admin.subjects.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Subjects" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Manage course subjects and curriculum" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: openAdd,
          className: "gap-2",
          "data-ocid": "admin.subjects.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { size: 15 }),
            "Add Subject"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-card", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b", "c", "d"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Code" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell", children: "Credits" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell", children: "Semester" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell", children: "Branch" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase hidden lg:table-cell", children: "Faculty" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
        allSubjects.map((s, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "tr",
          {
            "data-ocid": `admin.subject.item.${idx + 1}`,
            className: "border-b border-border last:border-0 hover:bg-primary/5 transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-xs font-medium", children: s.code }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium", children: s.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center hidden sm:table-cell", children: s.credits.toString() }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell", children: [
                "Sem ",
                s.semester.toString()
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell", children: s.branch }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs hidden lg:table-cell", children: getFacultyName(s.facultyId) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-center gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => openEdit(s),
                    className: "p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth",
                    "aria-label": "Edit subject",
                    "data-ocid": `admin.subject.edit_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Pen, { size: 13 })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => setDeleteTarget(s),
                    className: "p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth",
                    "aria-label": "Delete subject",
                    "data-ocid": `admin.subject.delete_button.${idx + 1}`,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { size: 13 })
                  }
                )
              ] }) })
            ]
          },
          s.id.toString()
        )),
        allSubjects.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "td",
          {
            colSpan: 7,
            className: "px-4 py-10 text-center text-muted-foreground",
            "data-ocid": "admin.subjects.empty_state",
            children: "No subjects found"
          }
        ) })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: modalOpen, onOpenChange: setModalOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { className: "max-w-lg", "data-ocid": "admin.subjects.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: editing ? "Edit Subject" : "Add Subject" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-4 py-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "subj-code", children: "Subject Code *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "subj-code",
              placeholder: "e.g. CS301",
              value: form.code,
              onChange: (e) => setForm((f) => ({ ...f, code: e.target.value })),
              "data-ocid": "admin.subjects.code_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "subj-name", children: "Subject Name *" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "subj-name",
              placeholder: "e.g. Data Structures",
              value: form.name,
              onChange: (e) => setForm((f) => ({ ...f, name: e.target.value })),
              "data-ocid": "admin.subjects.name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "subj-credits", children: "Credits" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: "subj-credits",
              type: "number",
              min: 1,
              max: 6,
              value: form.credits,
              onChange: (e) => setForm((f) => ({ ...f, credits: e.target.value })),
              "data-ocid": "admin.subjects.credits_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "subj-sem", children: "Semester" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              id: "subj-sem",
              value: form.semester,
              onChange: (e) => setForm((f) => ({ ...f, semester: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.subjects.semester_select",
              children: ["1", "2", "3", "4", "5", "6", "7", "8"].map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: s, children: [
                "Semester ",
                s
              ] }, s))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "subj-branch", children: "Branch" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "subj-branch",
              value: form.branch,
              onChange: (e) => setForm((f) => ({ ...f, branch: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.subjects.branch_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Select branch" }),
                BRANCHES.map((b) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: b, children: b }, b))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "subj-faculty", children: "Assigned Faculty" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "subj-faculty",
              value: form.facultyId,
              onChange: (e) => setForm((f) => ({ ...f, facultyId: e.target.value })),
              className: "w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring",
              "data-ocid": "admin.subjects.faculty_select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "Unassigned" }),
                faculty.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: f.id.toString(), children: f.name }, f.id.toString()))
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
            "data-ocid": "admin.subjects.cancel_button",
            children: "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: !form.code || !form.name,
            "data-ocid": "admin.subjects.submit_button",
            children: editing ? "Save Changes" : "Add Subject"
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
            "data-ocid": "admin.subjects.delete_dialog",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "font-display", children: "Delete Subject?" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground", children: [
                "Delete ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: deleteTarget == null ? void 0 : deleteTarget.name }),
                " (",
                deleteTarget == null ? void 0 : deleteTarget.code,
                ")?"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-end gap-3 pt-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    onClick: () => setDeleteTarget(null),
                    "data-ocid": "admin.subjects.delete_cancel_button",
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
                    "data-ocid": "admin.subjects.delete_confirm_button",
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
  AdminSubjects as default
};
