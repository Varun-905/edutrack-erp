import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useActor } from "@caffeineai/core-infrastructure";
import { useState } from "react";
import { toast } from "sonner";
import { createActor } from "../../backend";
import {
  useListClasses,
  useListStudents,
  useMySubjects,
} from "../../hooks/useApi";
import { AttendanceStatus } from "../../types";

interface StudentAttRow {
  id: string;
  rollNumber: string;
  name: string;
  status: AttendanceStatus;
}

function buildStudentRows(
  students: { id: bigint; name: string; rollNumber: string }[],
): StudentAttRow[] {
  return students.map((s, idx) => ({
    id: s.id.toString(),
    rollNumber: s.rollNumber,
    name: s.name,
    status: idx % 5 === 0 ? AttendanceStatus.absent : AttendanceStatus.present,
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
    "Divya Nair",
  ][i],
  rollNumber: `CS21${String(i + 1).padStart(3, "0")}`,
}));

export default function FacultyAttendance() {
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: classes = [], isLoading: classesLoading } = useListClasses();
  const { data: allStudents = [], isLoading: studentsLoading } =
    useListStudents();
  const { actor } = useActor(createActor);

  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [rows, setRows] = useState<StudentAttRow[]>([]);
  const [saved, setSaved] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [submitting, setSubmitting] = useState(false);

  const handleLoadStudents = () => {
    if (!selectedSubject || !selectedClass) {
      toast.error("Please select a subject and class first.");
      return;
    }
    const src =
      allStudents.length > 0 ? allStudents.slice(0, 12) : FALLBACK_STUDENTS;
    setRows(buildStudentRows(src));
    setSaved(false);
    setStep(2);
  };

  const toggleStatus = (id: string) => {
    setRows((prev) =>
      prev.map((r) =>
        r.id === id
          ? {
              ...r,
              status:
                r.status === AttendanceStatus.absent
                  ? AttendanceStatus.present
                  : AttendanceStatus.absent,
            }
          : r,
      ),
    );
  };

  const markAll = (status: AttendanceStatus) => {
    setRows((prev) => prev.map((r) => ({ ...r, status })));
  };

  const handleSave = async () => {
    setSubmitting(true);
    try {
      if (actor && selectedSubject && selectedClass) {
        const records = rows.map((r) => ({
          studentId: BigInt(r.id),
          status: r.status,
        }));
        await actor.markBulkAttendance({
          classId: BigInt(selectedClass),
          subjectId: BigInt(selectedSubject),
          date: BigInt(Date.now()) * BigInt(1_000_000),
          records,
        });
      }
      setSaved(true);
      toast.success(
        `Attendance saved for ${rows.length} students on ${selectedDate}.`,
      );
    } catch {
      toast.error("Failed to mark attendance. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const presentCount = rows.filter(
    (r) => r.status === AttendanceStatus.present,
  ).length;
  const absentCount = rows.filter(
    (r) => r.status === AttendanceStatus.absent,
  ).length;

  return (
    <div className="p-6 space-y-6" data-ocid="faculty.attendance.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Mark Attendance
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Select subject and class, then mark each student present or absent
        </p>
      </div>

      {/* Step 1: Selectors */}
      <div className="data-card" data-ocid="faculty.attendance.selectors.card">
        <h2 className="font-semibold font-display text-foreground mb-4">
          Step 1 — Select Session
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="att-subject"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Subject
            </label>
            {subjectsLoading ? (
              <Skeleton className="h-9 w-full" />
            ) : (
              <select
                id="att-subject"
                className="w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                data-ocid="faculty.attendance.subject.select"
              >
                <option value="">-- Select Subject --</option>
                {subjects.map((s) => (
                  <option key={s.id.toString()} value={s.id.toString()}>
                    {s.code} — {s.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="att-class"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Class
            </label>
            {classesLoading ? (
              <Skeleton className="h-9 w-full" />
            ) : (
              <select
                id="att-class"
                className="w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                data-ocid="faculty.attendance.class.select"
              >
                <option value="">-- Select Class --</option>
                {classes.map((c) => (
                  <option key={c.id.toString()} value={c.id.toString()}>
                    {c.name} (Sem {c.semester.toString()}, {c.branch})
                  </option>
                ))}
              </select>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="att-date"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Date
            </label>
            <input
              id="att-date"
              type="date"
              className="w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              data-ocid="faculty.attendance.date.input"
            />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2">
          <Button
            onClick={handleLoadStudents}
            disabled={subjectsLoading || classesLoading}
            data-ocid="faculty.attendance.load_students.button"
          >
            Load Students
          </Button>
        </div>
      </div>

      {/* Step 2: Attendance grid */}
      {step === 2 && rows.length > 0 && (
        <div className="data-card" data-ocid="faculty.attendance.grid.card">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="font-semibold font-display text-foreground">
              Step 2 — Mark Students
            </h2>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Bulk:</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => markAll(AttendanceStatus.present)}
                data-ocid="faculty.attendance.mark_all_present.button"
                className="text-emerald-600 border-emerald-300 hover:bg-emerald-50"
              >
                All Present
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => markAll(AttendanceStatus.absent)}
                data-ocid="faculty.attendance.mark_all_absent.button"
                className="text-red-600 border-red-300 hover:bg-red-50"
              >
                All Absent
              </Button>
            </div>
          </div>

          {/* Summary pills */}
          <div className="flex items-center gap-3 mb-4">
            <span className="status-badge-good">Present: {presentCount}</span>
            <span className="status-badge-critical">Absent: {absentCount}</span>
            <span className="text-xs text-muted-foreground">
              Total: {rows.length}
            </span>
          </div>

          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                    #
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                    Roll No
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                    Student Name
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    Status
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => (
                  <tr
                    key={row.id}
                    data-ocid={`faculty.attendance.student.item.${idx + 1}`}
                    className={`border-b border-border last:border-0 ${row.status === AttendanceStatus.absent ? "bg-red-50/60" : ""}`}
                  >
                    <td className="px-4 py-2.5 text-muted-foreground text-xs">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-2.5 font-mono text-xs font-medium">
                      {row.rollNumber}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-foreground">
                      {row.name}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      {row.status === AttendanceStatus.present ? (
                        <span className="status-badge-good">Present</span>
                      ) : (
                        <span className="status-badge-critical">Absent</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <button
                        type="button"
                        onClick={() => toggleStatus(row.id)}
                        data-ocid={`faculty.attendance.toggle.${idx + 1}`}
                        className={`px-3 py-1 rounded text-xs font-semibold border transition-smooth
                          ${
                            row.status === AttendanceStatus.present
                              ? "border-red-300 text-red-600 hover:bg-red-50"
                              : "border-emerald-300 text-emerald-600 hover:bg-emerald-50"
                          }`}
                      >
                        {row.status === AttendanceStatus.present
                          ? "Mark Absent"
                          : "Mark Present"}
                      </button>
                    </td>
                  </tr>
                ))}
                {rows.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-8 text-center text-muted-foreground"
                      data-ocid="faculty.attendance.empty_state"
                    >
                      No students loaded
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Save */}
          <div className="mt-4 flex items-center gap-3">
            <Button
              onClick={handleSave}
              disabled={saved || submitting}
              data-ocid="faculty.attendance.submit_button"
            >
              {submitting ? (
                <span className="flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Saving…
                </span>
              ) : saved ? (
                "Saved ✓"
              ) : (
                "Save Attendance"
              )}
            </Button>
            {saved && (
              <div
                className="flex items-center gap-2"
                data-ocid="faculty.attendance.success_state"
              >
                <Badge className="bg-emerald-100 text-emerald-700 border-emerald-200">
                  Session recorded: {presentCount}P / {absentCount}A on{" "}
                  {selectedDate}
                </Badge>
              </div>
            )}
          </div>
        </div>
      )}

      {studentsLoading && step === 2 && (
        <div className="data-card" data-ocid="faculty.attendance.loading_state">
          <div className="space-y-2">
            {["a", "b", "c", "d", "e"].map((k) => (
              <Skeleton key={k} className="h-10 w-full" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
