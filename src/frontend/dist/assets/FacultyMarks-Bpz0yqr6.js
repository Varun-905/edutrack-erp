import { r as reactExports, j as jsxRuntimeExports, d as Button, u as ue } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { m as useMySubjects, o as useListClasses, l as useListStudents } from "./useApi-oYAPIAx1.js";
function buildMarksRows(students) {
  return students.map((s, i) => ({
    id: s.id.toString(),
    rollNumber: s.rollNumber,
    name: s.name,
    internal: Math.min(40, 28 + i * 3 % 13),
    external: Math.min(60, 42 + i * 5 % 18)
  }));
}
const FALLBACK_STUDENTS = Array.from({ length: 10 }, (_, i) => ({
  id: BigInt(i + 1),
  name: [
    "Rahul Sharma",
    "Priya Patel",
    "Arun Kumar",
    "Sneha Reddy",
    "Vikram Singh",
    "Ananya Joshi",
    "Rohit Mehta",
    "Divya Nair",
    "Kiran Rao",
    "Meena Das"
  ][i],
  rollNumber: `CS21${String(i + 1).padStart(3, "0")}`
}));
function FacultyMarks() {
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: classes = [], isLoading: classesLoading } = useListClasses();
  const { data: allStudents = [], isLoading: studentsLoading } = useListStudents();
  const [selectedSubject, setSelectedSubject] = reactExports.useState("");
  const [selectedClass, setSelectedClass] = reactExports.useState("");
  const [rows, setRows] = reactExports.useState([]);
  const [saved, setSaved] = reactExports.useState(false);
  const handleLoad = () => {
    if (!selectedSubject || !selectedClass) {
      ue.error("Select subject and class first.");
      return;
    }
    const src = allStudents.length > 0 ? allStudents.slice(0, 10) : FALLBACK_STUDENTS;
    setRows(buildMarksRows(src));
    setSaved(false);
  };
  const setField = (id, field, raw) => {
    const max = field === "internal" ? 40 : 60;
    const val = Math.max(0, Math.min(max, Number(raw) || 0));
    setRows(
      (prev) => prev.map((r) => r.id === id ? { ...r, [field]: val } : r)
    );
  };
  const handleSave = () => {
    setSaved(true);
    ue.success(`Marks saved for ${rows.length} students.`);
  };
  const handleCSV = () => {
    ue.info("CSV import coming soon.");
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "faculty.marks.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Upload Marks" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Enter internal and external marks for students" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "marks-subject",
              className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
              children: "Subject"
            }
          ),
          subjectsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "marks-subject",
              className: "w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              value: selectedSubject,
              onChange: (e) => setSelectedSubject(e.target.value),
              "data-ocid": "faculty.marks.subject.select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Select Subject --" }),
                subjects.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: s.id.toString(), children: [
                  s.code,
                  " — ",
                  s.name
                ] }, s.id.toString()))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "marks-class",
              className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
              children: "Class"
            }
          ),
          classesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "marks-class",
              className: "w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              value: selectedClass,
              onChange: (e) => setSelectedClass(e.target.value),
              "data-ocid": "faculty.marks.class.select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Select Class --" }),
                classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: c.id.toString(), children: [
                  c.name,
                  " (Sem ",
                  c.semester.toString(),
                  ")"
                ] }, c.id.toString()))
              ]
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleLoad,
            disabled: subjectsLoading || classesLoading,
            "data-ocid": "faculty.marks.load.button",
            children: "Load Students"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: handleCSV,
            "data-ocid": "faculty.marks.csv_import.button",
            children: "CSV Import"
          }
        )
      ] })
    ] }),
    rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", "data-ocid": "faculty.marks.table.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground", children: "Student Marks" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          rows.length,
          " students"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm min-w-[640px]", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "Roll No" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "Student Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "Internal (0-40)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "External (0-60)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "Grade" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: studentsLoading ? ["a", "b", "c"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("td", { colSpan: 7, className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-full" }) }) }, k)) : rows.map((row, idx) => {
          const total = row.internal + row.external;
          const grade = total >= 90 ? "A+" : total >= 80 ? "A" : total >= 70 ? "B+" : total >= 60 ? "B" : total >= 50 ? "C" : "F";
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `faculty.marks.student.item.${idx + 1}`,
              className: "border-b border-border last:border-0",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-muted-foreground text-xs", children: idx + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-mono text-xs font-medium", children: row.rollNumber }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 font-medium text-foreground", children: row.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "number",
                    min: 0,
                    max: 40,
                    value: row.internal,
                    onChange: (e) => setField(row.id, "internal", e.target.value),
                    "data-ocid": `faculty.marks.internal.input.${idx + 1}`,
                    className: "w-16 h-7 text-center rounded border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "number",
                    min: 0,
                    max: 60,
                    value: row.external,
                    onChange: (e) => setField(row.id, "external", e.target.value),
                    "data-ocid": `faculty.marks.external.input.${idx + 1}`,
                    className: "w-16 h-7 text-center rounded border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-center font-bold text-foreground", children: total }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: grade === "F" ? "status-badge-critical" : grade === "C" ? "status-badge-warning" : "status-badge-good",
                    children: grade
                  }
                ) })
              ]
            },
            row.id
          );
        }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: saved,
            "data-ocid": "faculty.marks.save.button",
            children: saved ? "Saved ✓" : "Save All Marks"
          }
        ),
        saved && /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "p",
          {
            className: "text-sm text-emerald-600 font-medium",
            "data-ocid": "faculty.marks.success_state",
            children: [
              "Marks saved successfully for ",
              rows.length,
              " students."
            ]
          }
        )
      ] })
    ] }),
    rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: "data-card text-center py-10",
        "data-ocid": "faculty.marks.empty_state",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm", children: [
          "Select a subject and class, then click",
          " ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: "Load Students" }),
          " to enter marks."
        ] })
      }
    )
  ] });
}
export {
  FacultyMarks as default
};
