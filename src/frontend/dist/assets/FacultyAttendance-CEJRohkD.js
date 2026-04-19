import { l as useActor, r as reactExports, A as AttendanceStatus, j as jsxRuntimeExports, d as Button, b as Badge, u as ue, m as createActor } from "./index-DMYoSv5f.js";
import { S as Skeleton } from "./skeleton-DgaR8meO.js";
import { m as useMySubjects, o as useListClasses, l as useListStudents } from "./useApi-oYAPIAx1.js";
function buildStudentRows(students) {
  return students.map((s, idx) => ({
    id: s.id.toString(),
    rollNumber: s.rollNumber,
    name: s.name,
    status: idx % 5 === 0 ? AttendanceStatus.absent : AttendanceStatus.present
  }));
}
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
function FacultyAttendance() {
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: classes = [], isLoading: classesLoading } = useListClasses();
  const { data: allStudents = [], isLoading: studentsLoading } = useListStudents();
  const { actor } = useActor(createActor);
  const [selectedSubject, setSelectedSubject] = reactExports.useState("");
  const [selectedClass, setSelectedClass] = reactExports.useState("");
  const [selectedDate, setSelectedDate] = reactExports.useState(
    (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
  );
  const [rows, setRows] = reactExports.useState([]);
  const [saved, setSaved] = reactExports.useState(false);
  const [step, setStep] = reactExports.useState(1);
  const [submitting, setSubmitting] = reactExports.useState(false);
  const handleLoadStudents = () => {
    if (!selectedSubject || !selectedClass) {
      ue.error("Please select a subject and class first.");
      return;
    }
    const src = allStudents.length > 0 ? allStudents.slice(0, 12) : FALLBACK_STUDENTS;
    setRows(buildStudentRows(src));
    setSaved(false);
    setStep(2);
  };
  const toggleStatus = (id) => {
    setRows(
      (prev) => prev.map(
        (r) => r.id === id ? {
          ...r,
          status: r.status === AttendanceStatus.absent ? AttendanceStatus.present : AttendanceStatus.absent
        } : r
      )
    );
  };
  const markAll = (status) => {
    setRows((prev) => prev.map((r) => ({ ...r, status })));
  };
  const handleSave = async () => {
    setSubmitting(true);
    try {
      if (actor && selectedSubject && selectedClass) {
        const records = rows.map((r) => ({
          studentId: BigInt(r.id),
          status: r.status
        }));
        await actor.markBulkAttendance({
          classId: BigInt(selectedClass),
          subjectId: BigInt(selectedSubject),
          date: BigInt(Date.now()) * BigInt(1e6),
          records
        });
      }
      setSaved(true);
      ue.success(
        `Attendance saved for ${rows.length} students on ${selectedDate}.`
      );
    } catch {
      ue.error("Failed to mark attendance. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };
  const presentCount = rows.filter(
    (r) => r.status === AttendanceStatus.present
  ).length;
  const absentCount = rows.filter(
    (r) => r.status === AttendanceStatus.absent
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-6", "data-ocid": "faculty.attendance.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold font-display text-foreground", children: "Mark Attendance" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-0.5", children: "Select subject and class, then mark each student present or absent" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", "data-ocid": "faculty.attendance.selectors.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground mb-4", children: "Step 1 — Select Session" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "att-subject",
              className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
              children: "Subject"
            }
          ),
          subjectsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "att-subject",
              className: "w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              value: selectedSubject,
              onChange: (e) => setSelectedSubject(e.target.value),
              "data-ocid": "faculty.attendance.subject.select",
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
              htmlFor: "att-class",
              className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
              children: "Class"
            }
          ),
          classesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full" }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "select",
            {
              id: "att-class",
              className: "w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              value: selectedClass,
              onChange: (e) => setSelectedClass(e.target.value),
              "data-ocid": "faculty.attendance.class.select",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: "", children: "-- Select Class --" }),
                classes.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: c.id.toString(), children: [
                  c.name,
                  " (Sem ",
                  c.semester.toString(),
                  ", ",
                  c.branch,
                  ")"
                ] }, c.id.toString()))
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "label",
            {
              htmlFor: "att-date",
              className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
              children: "Date"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              id: "att-date",
              type: "date",
              className: "w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring",
              value: selectedDate,
              onChange: (e) => setSelectedDate(e.target.value),
              "data-ocid": "faculty.attendance.date.input"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-4 flex items-center gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          onClick: handleLoadStudents,
          disabled: subjectsLoading || classesLoading,
          "data-ocid": "faculty.attendance.load_students.button",
          children: "Load Students"
        }
      ) })
    ] }),
    step === 2 && rows.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "data-card", "data-ocid": "faculty.attendance.grid.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center justify-between gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-semibold font-display text-foreground", children: "Step 2 — Mark Students" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Bulk:" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => markAll(AttendanceStatus.present),
              "data-ocid": "faculty.attendance.mark_all_present.button",
              className: "text-emerald-600 border-emerald-300 hover:bg-emerald-50",
              children: "All Present"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => markAll(AttendanceStatus.absent),
              "data-ocid": "faculty.attendance.mark_all_absent.button",
              className: "text-red-600 border-red-300 hover:bg-red-50",
              children: "All Absent"
            }
          )
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "status-badge-good", children: [
          "Present: ",
          presentCount
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "status-badge-critical", children: [
          "Absent: ",
          absentCount
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          "Total: ",
          rows.length
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bordered-table", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "striped-table w-full text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "bg-primary text-primary-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "#" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "Roll No" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs uppercase tracking-wide", children: "Student Name" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-center text-xs uppercase tracking-wide", children: "Action" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("tbody", { children: [
          rows.map((row, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "tr",
            {
              "data-ocid": `faculty.attendance.student.item.${idx + 1}`,
              className: `border-b border-border last:border-0 ${row.status === AttendanceStatus.absent ? "bg-red-50/60" : ""}`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-muted-foreground text-xs", children: idx + 1 }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-mono text-xs font-medium", children: row.rollNumber }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 font-medium text-foreground", children: row.name }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: row.status === AttendanceStatus.present ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-badge-good", children: "Present" }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status-badge-critical", children: "Absent" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-2.5 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    onClick: () => toggleStatus(row.id),
                    "data-ocid": `faculty.attendance.toggle.${idx + 1}`,
                    className: `px-3 py-1 rounded text-xs font-semibold border transition-smooth
                          ${row.status === AttendanceStatus.present ? "border-red-300 text-red-600 hover:bg-red-50" : "border-emerald-300 text-emerald-600 hover:bg-emerald-50"}`,
                    children: row.status === AttendanceStatus.present ? "Mark Absent" : "Mark Present"
                  }
                ) })
              ]
            },
            row.id
          )),
          rows.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "td",
            {
              colSpan: 5,
              className: "px-4 py-8 text-center text-muted-foreground",
              "data-ocid": "faculty.attendance.empty_state",
              children: "No students loaded"
            }
          ) })
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleSave,
            disabled: saved || submitting,
            "data-ocid": "faculty.attendance.submit_button",
            children: submitting ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" }),
              "Saving…"
            ] }) : saved ? "Saved ✓" : "Save Attendance"
          }
        ),
        saved && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex items-center gap-2",
            "data-ocid": "faculty.attendance.success_state",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-emerald-100 text-emerald-700 border-emerald-200", children: [
              "Session recorded: ",
              presentCount,
              "P / ",
              absentCount,
              "A on",
              " ",
              selectedDate
            ] })
          }
        )
      ] })
    ] }),
    studentsLoading && step === 2 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "data-card", "data-ocid": "faculty.attendance.loading_state", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: ["a", "b", "c", "d", "e"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" }, k)) }) })
  ] });
}
export {
  FacultyAttendance as default
};
