import { CheckCircle } from "lucide-react";
import { useAttendanceSummary, useMarks } from "../../hooks/useApi";

const SAMPLE_BACKLOGS = [
  {
    id: 1n,
    subjectId: 7n,
    subjectName: "Engineering Mathematics II",
    semester: 3n,
    totalMarks: 32,
    grade: "F",
    internalMarks: 12,
    externalMarks: 20,
    academicYear: "2023-24",
    studentId: 1n,
  },
];

export default function StudentBacklogs() {
  const { data: summary = [] } = useAttendanceSummary();
  const { data: marks = [] } = useMarks();

  const backlogs =
    marks.length > 0 ? marks.filter((m) => m.grade === "F") : SAMPLE_BACKLOGS;
  const atRiskSubjects = summary.filter((s) => s.isAtRisk);

  const allClear =
    backlogs.length === 0 && atRiskSubjects.length === 0 && marks.length > 0;

  return (
    <div className="p-6 space-y-6" data-ocid="student_backlogs.page">
      <h1 className="text-2xl font-bold font-display text-foreground">
        Backlogs
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          {
            label: "Failed Subjects",
            value: String(backlogs.length),
            color: backlogs.length > 0 ? "text-red-600" : "text-emerald-600",
          },
          {
            label: "Attendance At-Risk",
            value: String(atRiskSubjects.length),
            color:
              atRiskSubjects.length > 0 ? "text-amber-600" : "text-emerald-600",
          },
          {
            label: "Pending Exams",
            value: String(backlogs.length),
            color: backlogs.length > 0 ? "text-red-600" : "text-emerald-600",
          },
          {
            label: "Cleared",
            value:
              marks.length > 0 ? String(marks.length - backlogs.length) : "0",
            color: "text-emerald-600",
          },
        ].map(({ label, value, color }) => (
          <div key={label} className="data-card text-center">
            <p className={`text-3xl font-bold font-display ${color}`}>
              {value}
            </p>
            <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wide">
              {label}
            </p>
          </div>
        ))}
      </div>

      {/* Backlog table */}
      {backlogs.length > 0 && (
        <div className="data-card">
          <h2 className="font-semibold text-foreground mb-4">
            Failed Subjects (Arrears)
          </h2>
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase">#</th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Subject
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Semester
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                    Internal
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                    External
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Total
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Grade
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {backlogs.map((m, idx) => (
                  <tr
                    key={m.id.toString()}
                    className="border-b border-border last:border-0"
                    data-ocid={`student_backlogs.item.${idx + 1}`}
                  >
                    <td className="px-4 py-2.5 text-muted-foreground font-mono text-xs">
                      {idx + 1}
                    </td>
                    <td className="px-4 py-2.5 font-medium text-foreground">
                      {"subjectName" in m
                        ? (m as { subjectName: string }).subjectName
                        : `Subject #${m.subjectId.toString()}`}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground">
                      Sem {m.semester.toString()}
                    </td>
                    <td className="px-4 py-2.5 text-center hidden sm:table-cell">
                      {m.internalMarks.toFixed(0)}
                    </td>
                    <td className="px-4 py-2.5 text-center hidden sm:table-cell">
                      {m.externalMarks.toFixed(0)}
                    </td>
                    <td className="px-4 py-2.5 text-center font-semibold">
                      {m.totalMarks.toFixed(0)}
                    </td>
                    <td className="px-4 py-2.5 text-center text-red-600 font-bold">
                      {m.grade}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className="status-badge-critical">Arrear</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 p-3 rounded-md bg-red-50 border border-red-200 text-xs text-red-700">
            <strong>Action Required:</strong> You have {backlogs.length} backlog
            subject{backlogs.length > 1 ? "s" : ""}. Register for supplementary
            examinations through the Exam Cell before the deadline.
          </div>
        </div>
      )}

      {/* At-risk attendance */}
      {atRiskSubjects.length > 0 && (
        <div className="data-card">
          <h2 className="font-semibold text-foreground mb-4">
            Attendance At-Risk Subjects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {atRiskSubjects.map((s, idx) => (
              <div
                key={s.subjectId.toString()}
                className="p-4 rounded-md border border-amber-200 bg-amber-50"
                data-ocid={`student_backlogs.atrisk.item.${idx + 1}`}
              >
                <p className="font-semibold text-sm text-foreground">
                  {s.subjectName}
                </p>
                <p className="text-amber-700 font-bold text-lg mt-1">
                  {s.percentage.toFixed(1)}%
                </p>
                <p className="text-xs text-amber-600 mt-1">
                  {s.attendedClasses.toString()} attended /{" "}
                  {s.totalClasses.toString()} held — need 75% to be eligible
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* All clear */}
      {allClear && (
        <div
          className="data-card text-center py-12"
          data-ocid="student_backlogs.empty_state"
        >
          <CheckCircle size={48} className="text-emerald-600 mx-auto mb-3" />
          <p className="text-emerald-600 font-bold text-lg">No Backlogs!</p>
          <p className="text-muted-foreground text-sm mt-1">
            You have no failed subjects or attendance issues. Keep it up!
          </p>
        </div>
      )}
    </div>
  );
}
