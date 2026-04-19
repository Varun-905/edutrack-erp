import { Skeleton } from "@/components/ui/skeleton";
import { AlertTriangle, CheckCircle } from "lucide-react";
import { AIChatbot } from "../../components/AIChatbot";
import {
  useAttendancePredictions,
  useAttendanceSummary,
} from "../../hooks/useApi";
import {
  getAttendanceBadgeClass,
  getAttendanceLabel,
} from "../../utils/attendance";

const SAMPLE_SUMMARY = [
  {
    subjectName: "Data Structures & Algorithms",
    subjectId: 1n,
    totalClasses: 45n,
    attendedClasses: 42n,
    percentage: 93.3,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo",
  },
  {
    subjectName: "Database Management Systems",
    subjectId: 2n,
    totalClasses: 40n,
    attendedClasses: 35n,
    percentage: 87.5,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo",
  },
  {
    subjectName: "Computer Networks",
    subjectId: 3n,
    totalClasses: 38n,
    attendedClasses: 30n,
    percentage: 78.9,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo",
  },
  {
    subjectName: "Operating Systems",
    subjectId: 4n,
    totalClasses: 42n,
    attendedClasses: 30n,
    percentage: 71.4,
    isAtRisk: true,
    studentId: 1n,
    studentName: "Demo",
  },
  {
    subjectName: "Software Engineering",
    subjectId: 5n,
    totalClasses: 36n,
    attendedClasses: 32n,
    percentage: 88.9,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo",
  },
  {
    subjectName: "Web Technologies",
    subjectId: 6n,
    totalClasses: 34n,
    attendedClasses: 26n,
    percentage: 76.5,
    isAtRisk: false,
    studentId: 1n,
    studentName: "Demo",
  },
];

const SAMPLE_PREDICTIONS = [
  {
    subjectId: 4n,
    subjectName: "Operating Systems",
    currentPercentage: 71.4,
    predictedPercentage: 73.2,
    classesNeededFor75: 6n,
    currentAttended: 30n,
    currentTotal: 42n,
    recommendation:
      "Attend all remaining 6 classes consecutively to reach 75%.",
    studentId: 1n,
  },
];

export default function StudentAttendance() {
  const { data: summary = [], isLoading } = useAttendanceSummary();
  const { data: predictions = [] } = useAttendancePredictions();

  const displaySummary = summary.length > 0 ? summary : SAMPLE_SUMMARY;
  const displayPredictions =
    predictions.length > 0 ? predictions : SAMPLE_PREDICTIONS;

  const overallPct =
    displaySummary.reduce((s, a) => s + a.percentage, 0) /
    Math.max(displaySummary.length, 1);
  const atRiskCount = displaySummary.filter((s) => s.isAtRisk).length;

  return (
    <div className="p-6 space-y-6" data-ocid="student_attendance.page">
      <h1 className="text-2xl font-bold font-display text-foreground">
        Attendance
      </h1>

      {/* Summary stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          {
            label: "Overall %",
            value: `${Math.round(overallPct)}%`,
            color: overallPct >= 75 ? "text-emerald-600" : "text-red-600",
          },
          {
            label: "Subjects",
            value: String(displaySummary.length),
            color: "text-foreground",
          },
          {
            label: "At Risk",
            value: String(atRiskCount),
            color: atRiskCount > 0 ? "text-red-600" : "text-emerald-600",
          },
          {
            label: "Safe",
            value: String(displaySummary.length - atRiskCount),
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

      {/* Subject-wise table */}
      <div className="data-card">
        <h2 className="font-semibold text-foreground mb-4">
          Subject-wise Attendance
        </h2>
        {isLoading ? (
          <div
            className="space-y-2"
            data-ocid="student_attendance.table.loading_state"
          >
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                    Subject
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    H (Held)
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    A (Attended)
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                    %
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden sm:table-cell">
                    Status
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell">
                    Risk
                  </th>
                </tr>
              </thead>
              <tbody>
                {displaySummary.map((row, idx) => (
                  <tr
                    key={row.subjectId.toString()}
                    className="border-b border-border last:border-0"
                    data-ocid={`student_attendance.row.item.${idx + 1}`}
                  >
                    <td className="px-4 py-2.5 font-medium text-foreground">
                      {row.subjectName}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground">
                      {row.totalClasses.toString()}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground">
                      {row.attendedClasses.toString()}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <span className={getAttendanceBadgeClass(row.percentage)}>
                        {row.percentage.toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-center hidden sm:table-cell">
                      <span
                        className={
                          row.percentage >= 75
                            ? "text-emerald-600 font-medium"
                            : "text-red-600 font-medium"
                        }
                      >
                        {getAttendanceLabel(row.percentage)}
                      </span>
                    </td>
                    <td className="px-4 py-2.5 text-center hidden md:table-cell">
                      {row.isAtRisk ? (
                        <span className="inline-flex items-center gap-1 text-red-500 text-xs font-medium">
                          <AlertTriangle size={12} /> At Risk
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-emerald-600 text-xs font-medium">
                          <CheckCircle size={12} /> Safe
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* AI Predictions */}
      {displayPredictions.length > 0 && (
        <div
          className="data-card"
          data-ocid="student_attendance.predictions.card"
        >
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle size={16} className="text-amber-600" />
            <h2 className="font-semibold text-foreground">
              Attendance Predictions & Alerts
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {displayPredictions.map((p, idx) => (
              <div
                key={p.subjectId.toString()}
                className="p-4 rounded-md border border-amber-200 bg-amber-50"
                data-ocid={`student_attendance.prediction.item.${idx + 1}`}
              >
                <p className="font-semibold text-foreground text-sm">
                  {p.subjectName}
                </p>
                <div className="flex items-center gap-6 mt-3">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Current</p>
                    <p className="font-bold text-xl text-red-600">
                      {p.currentPercentage.toFixed(1)}%
                    </p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground">Predicted</p>
                    <p className="font-bold text-xl text-blue-600">
                      {p.predictedPercentage.toFixed(1)}%
                    </p>
                  </div>
                  {Number(p.classesNeededFor75) > 0 && (
                    <div className="text-center">
                      <p className="text-xs text-muted-foreground">
                        Need for 75%
                      </p>
                      <p className="font-bold text-xl text-amber-600">
                        {p.classesNeededFor75.toString()}
                      </p>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-xs text-muted-foreground border-t border-amber-200 pt-2">
                  {p.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      <AIChatbot />
    </div>
  );
}
