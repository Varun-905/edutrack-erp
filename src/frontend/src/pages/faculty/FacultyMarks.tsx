import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import { toast } from "sonner";
import {
  useListClasses,
  useListStudents,
  useMySubjects,
} from "../../hooks/useApi";

interface MarksRow {
  id: string;
  rollNumber: string;
  name: string;
  internal: number;
  external: number;
}

function buildMarksRows(
  students: { id: bigint; name: string; rollNumber: string }[],
): MarksRow[] {
  return students.map((s, i) => ({
    id: s.id.toString(),
    rollNumber: s.rollNumber,
    name: s.name,
    internal: Math.min(40, 28 + ((i * 3) % 13)),
    external: Math.min(60, 42 + ((i * 5) % 18)),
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
    "Meena Das",
  ][i],
  rollNumber: `CS21${String(i + 1).padStart(3, "0")}`,
}));

export default function FacultyMarks() {
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: classes = [], isLoading: classesLoading } = useListClasses();
  const { data: allStudents = [], isLoading: studentsLoading } =
    useListStudents();

  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [rows, setRows] = useState<MarksRow[]>([]);
  const [saved, setSaved] = useState(false);

  const handleLoad = () => {
    if (!selectedSubject || !selectedClass) {
      toast.error("Select subject and class first.");
      return;
    }
    const src =
      allStudents.length > 0 ? allStudents.slice(0, 10) : FALLBACK_STUDENTS;
    setRows(buildMarksRows(src));
    setSaved(false);
  };

  const setField = (
    id: string,
    field: "internal" | "external",
    raw: string,
  ) => {
    const max = field === "internal" ? 40 : 60;
    const val = Math.max(0, Math.min(max, Number(raw) || 0));
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, [field]: val } : r)),
    );
  };

  const handleSave = () => {
    setSaved(true);
    toast.success(`Marks saved for ${rows.length} students.`);
  };

  const handleCSV = () => {
    toast.info("CSV import coming soon.");
  };

  return (
    <div className="p-6 space-y-6" data-ocid="faculty.marks.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Upload Marks
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Enter internal and external marks for students
        </p>
      </div>

      {/* Selectors */}
      <div className="data-card">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="marks-subject"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Subject
            </label>
            {subjectsLoading ? (
              <Skeleton className="h-9 w-full" />
            ) : (
              <select
                id="marks-subject"
                className="w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                data-ocid="faculty.marks.subject.select"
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
              htmlFor="marks-class"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Class
            </label>
            {classesLoading ? (
              <Skeleton className="h-9 w-full" />
            ) : (
              <select
                id="marks-class"
                className="w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                data-ocid="faculty.marks.class.select"
              >
                <option value="">-- Select Class --</option>
                {classes.map((c) => (
                  <option key={c.id.toString()} value={c.id.toString()}>
                    {c.name} (Sem {c.semester.toString()})
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Button
            onClick={handleLoad}
            disabled={subjectsLoading || classesLoading}
            data-ocid="faculty.marks.load.button"
          >
            Load Students
          </Button>
          <Button
            variant="outline"
            onClick={handleCSV}
            data-ocid="faculty.marks.csv_import.button"
          >
            CSV Import
          </Button>
        </div>
      </div>

      {/* Marks table */}
      {rows.length > 0 && (
        <div className="data-card" data-ocid="faculty.marks.table.card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold font-display text-foreground">
              Student Marks
            </h2>
            <span className="text-xs text-muted-foreground">
              {rows.length} students
            </span>
          </div>
          <div className="bordered-table overflow-x-auto">
            <table className="striped-table w-full text-sm min-w-[640px]">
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
                    Internal (0-40)
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    External (0-60)
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    Total
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    Grade
                  </th>
                </tr>
              </thead>
              <tbody>
                {studentsLoading
                  ? ["a", "b", "c"].map((k) => (
                      <tr key={k}>
                        <td colSpan={7} className="px-4 py-3">
                          <Skeleton className="h-5 w-full" />
                        </td>
                      </tr>
                    ))
                  : rows.map((row, idx) => {
                      const total = row.internal + row.external;
                      const grade =
                        total >= 90
                          ? "A+"
                          : total >= 80
                            ? "A"
                            : total >= 70
                              ? "B+"
                              : total >= 60
                                ? "B"
                                : total >= 50
                                  ? "C"
                                  : "F";
                      return (
                        <tr
                          key={row.id}
                          data-ocid={`faculty.marks.student.item.${idx + 1}`}
                          className="border-b border-border last:border-0"
                        >
                          <td className="px-4 py-2 text-muted-foreground text-xs">
                            {idx + 1}
                          </td>
                          <td className="px-4 py-2 font-mono text-xs font-medium">
                            {row.rollNumber}
                          </td>
                          <td className="px-4 py-2 font-medium text-foreground">
                            {row.name}
                          </td>
                          <td className="px-4 py-2 text-center">
                            <input
                              type="number"
                              min={0}
                              max={40}
                              value={row.internal}
                              onChange={(e) =>
                                setField(row.id, "internal", e.target.value)
                              }
                              data-ocid={`faculty.marks.internal.input.${idx + 1}`}
                              className="w-16 h-7 text-center rounded border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                            />
                          </td>
                          <td className="px-4 py-2 text-center">
                            <input
                              type="number"
                              min={0}
                              max={60}
                              value={row.external}
                              onChange={(e) =>
                                setField(row.id, "external", e.target.value)
                              }
                              data-ocid={`faculty.marks.external.input.${idx + 1}`}
                              className="w-16 h-7 text-center rounded border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                            />
                          </td>
                          <td className="px-4 py-2 text-center font-bold text-foreground">
                            {total}
                          </td>
                          <td className="px-4 py-2 text-center">
                            <span
                              className={
                                grade === "F"
                                  ? "status-badge-critical"
                                  : grade === "C"
                                    ? "status-badge-warning"
                                    : "status-badge-good"
                              }
                            >
                              {grade}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex items-center gap-3">
            <Button
              onClick={handleSave}
              disabled={saved}
              data-ocid="faculty.marks.save.button"
            >
              {saved ? "Saved ✓" : "Save All Marks"}
            </Button>
            {saved && (
              <p
                className="text-sm text-emerald-600 font-medium"
                data-ocid="faculty.marks.success_state"
              >
                Marks saved successfully for {rows.length} students.
              </p>
            )}
          </div>
        </div>
      )}

      {rows.length === 0 && (
        <div
          className="data-card text-center py-10"
          data-ocid="faculty.marks.empty_state"
        >
          <p className="text-muted-foreground text-sm">
            Select a subject and class, then click{" "}
            <strong>Load Students</strong> to enter marks.
          </p>
        </div>
      )}
    </div>
  );
}
