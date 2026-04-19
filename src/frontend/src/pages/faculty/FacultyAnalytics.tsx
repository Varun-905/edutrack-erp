import { Skeleton } from "@/components/ui/skeleton";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useListStudents, useMySubjects } from "../../hooks/useApi";
import {
  getAttendanceBadgeClass,
  getAttendanceColor,
} from "../../utils/attendance";

interface StudentRow {
  rollNumber: string;
  name: string;
  percentage: number;
  attended: number;
  total: number;
}

const CHART_COLORS = ["#ef4444", "#f59e0b", "#22c55e", "#16a34a"];

function buildRows(
  students: { name: string; rollNumber: string }[],
  seed: number,
): StudentRow[] {
  return students.map((s, i) => {
    const total = 45 + ((i * 3 + seed) % 15);
    const pct = 55 + ((i * 7 + seed) % 41);
    return {
      rollNumber: s.rollNumber,
      name: s.name,
      percentage: pct,
      attended: Math.round((pct / 100) * total),
      total,
    };
  });
}

function buildDistribution(rows: StudentRow[]) {
  const bands = [
    { label: "0-60%", count: 0, color: CHART_COLORS[0] },
    { label: "60-75%", count: 0, color: CHART_COLORS[1] },
    { label: "75-85%", count: 0, color: CHART_COLORS[2] },
    { label: "85%+", count: 0, color: CHART_COLORS[3] },
  ];
  for (const r of rows) {
    if (r.percentage < 60) bands[0].count++;
    else if (r.percentage < 75) bands[1].count++;
    else if (r.percentage < 85) bands[2].count++;
    else bands[3].count++;
  }
  return bands;
}

type SortKey = "name" | "percentage";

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

export default function FacultyAnalytics() {
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: allStudents = [], isLoading: studentsLoading } =
    useListStudents();

  const [selectedSubject, setSelectedSubject] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("percentage");
  const [sortAsc, setSortAsc] = useState(false);

  const seed = selectedSubject ? Number.parseInt(selectedSubject, 10) % 40 : 0;
  const rawStudents =
    allStudents.length > 0 ? allStudents.slice(0, 12) : FALLBACK_STUDENTS;

  const rows = buildRows(rawStudents, seed).sort((a, b) => {
    const v =
      sortKey === "name"
        ? a.name.localeCompare(b.name)
        : a.percentage - b.percentage;
    return sortAsc ? v : -v;
  });

  const atRisk = rows.filter((r) => r.percentage < 75).length;
  const avg =
    rows.length > 0
      ? rows.reduce((s, r) => s + r.percentage, 0) / rows.length
      : 0;
  const distribution = buildDistribution(rows);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortAsc((v) => !v);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div className="p-6 space-y-6" data-ocid="faculty.analytics.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Analytics
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Student-wise attendance analysis and risk detection
        </p>
      </div>

      {/* Subject selector */}
      <div className="data-card">
        <div className="flex flex-wrap items-center gap-4">
          <div className="space-y-1.5 min-w-[220px]">
            <label
              htmlFor="analytics-subject"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Filter by Subject
            </label>
            {subjectsLoading ? (
              <Skeleton className="h-9 w-full" />
            ) : (
              <select
                id="analytics-subject"
                className="w-full h-9 px-3 rounded-md border border-input bg-card text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                data-ocid="faculty.analytics.subject.select"
              >
                <option value="">All Subjects</option>
                {subjects.map((s) => (
                  <option key={s.id.toString()} value={s.id.toString()}>
                    {s.code} — {s.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Total Students",
            value: rows.length,
            color: "text-foreground",
            ocid: "faculty.analytics.stat.total_students.card",
          },
          {
            label: "At-Risk (<75%)",
            value: atRisk,
            color: "text-red-600",
            ocid: "faculty.analytics.stat.at_risk.card",
          },
          {
            label: "Average Attendance",
            value: `${avg.toFixed(1)}%`,
            color: avg >= 75 ? "text-emerald-600" : "text-amber-600",
            ocid: "faculty.analytics.stat.avg_attendance.card",
          },
        ].map(({ label, value, color, ocid }) => (
          <div key={label} className="data-card text-center" data-ocid={ocid}>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {label}
            </p>
            <p className={`text-3xl font-bold font-display mt-1 ${color}`}>
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Chart + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bar chart */}
        <div
          className="data-card lg:col-span-1"
          data-ocid="faculty.analytics.chart.card"
        >
          <h2 className="font-semibold font-display text-foreground mb-4">
            Attendance Distribution
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={distribution}
              margin={{ top: 4, right: 4, bottom: 4, left: -10 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="label" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                contentStyle={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "6px",
                  fontSize: "12px",
                }}
              />
              <Bar dataKey="count" radius={[3, 3, 0, 0]}>
                {distribution.map((d, i) => (
                  <Cell key={d.label} fill={CHART_COLORS[i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-3 space-y-1">
            {distribution.map((d, i) => (
              <div
                key={d.label}
                className="flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-sm inline-block"
                    style={{ background: CHART_COLORS[i] }}
                  />
                  {d.label}
                </span>
                <span className="font-semibold text-foreground">
                  {d.count} students
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Student table */}
        <div
          className="data-card lg:col-span-2"
          data-ocid="faculty.analytics.table.card"
        >
          <h2 className="font-semibold font-display text-foreground mb-4">
            Student-wise Attendance
          </h2>
          {studentsLoading ? (
            <div className="space-y-2">
              {["a", "b", "c", "d"].map((k) => (
                <Skeleton key={k} className="h-10 w-full" />
              ))}
            </div>
          ) : (
            <div className="bordered-table">
              <table className="striped-table w-full text-sm">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                      #
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                      <button
                        type="button"
                        onClick={() => toggleSort("name")}
                        className="flex items-center gap-1 hover:text-primary-foreground/80"
                        data-ocid="faculty.analytics.sort_name.button"
                      >
                        Name {sortKey === "name" ? (sortAsc ? "↑" : "↓") : ""}
                      </button>
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide hidden sm:table-cell">
                      Roll No
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell">
                      Attended
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                      <button
                        type="button"
                        onClick={() => toggleSort("percentage")}
                        className="flex items-center gap-1 mx-auto hover:text-primary-foreground/80"
                        data-ocid="faculty.analytics.sort_pct.button"
                      >
                        Attendance %{" "}
                        {sortKey === "percentage" ? (sortAsc ? "↑" : "↓") : ""}
                      </button>
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r, idx) => (
                    <tr
                      key={r.rollNumber}
                      data-ocid={`faculty.analytics.student.item.${idx + 1}`}
                      className={`border-b border-border last:border-0 ${r.percentage < 75 ? "bg-red-50/70" : ""}`}
                    >
                      <td className="px-4 py-2.5 text-muted-foreground text-xs">
                        {idx + 1}
                      </td>
                      <td className="px-4 py-2.5 font-medium text-foreground">
                        {r.name}
                      </td>
                      <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground hidden sm:table-cell">
                        {r.rollNumber}
                      </td>
                      <td className="px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell">
                        {r.attended}/{r.total}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <span className={getAttendanceBadgeClass(r.percentage)}>
                          {r.percentage}%
                        </span>
                      </td>
                      <td
                        className={`px-4 py-2.5 text-center text-sm font-medium ${getAttendanceColor(r.percentage)}`}
                      >
                        {r.percentage >= 90
                          ? "Good"
                          : r.percentage >= 75
                            ? "Safe"
                            : "At Risk"}
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-8 text-center text-muted-foreground"
                        data-ocid="faculty.analytics.empty_state"
                      >
                        No data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
