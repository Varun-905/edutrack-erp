import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Download, FileText, Printer } from "lucide-react";
import { useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  useListClasses,
  useListFaculty,
  useListStudents,
  useListSubjects,
} from "../../hooks/useApi";

const COLORS = ["#16a34a", "#2563eb", "#d97706", "#7c3aed", "#0891b2"];

const SAMPLE_ATTENDANCE = [
  { subject: "CS301", present: 85, absent: 15 },
  { subject: "CS302", present: 78, absent: 22 },
  { subject: "CS303", present: 92, absent: 8 },
  { subject: "CS304", present: 68, absent: 32 },
  { subject: "CS305", present: 74, absent: 26 },
  { subject: "CS306", present: 88, absent: 12 },
];

const CGPA_DISTRIBUTION = [
  { range: "9-10 (O)", count: 18 },
  { range: "8-9 (A+)", count: 42 },
  { range: "7-8 (A)", count: 56 },
  { range: "6-7 (B+)", count: 38 },
  { range: "5-6 (B)", count: 22 },
  { range: "<5 (C)", count: 9 },
];

export default function AdminReports() {
  const { data: students = [] } = useListStudents();
  const { data: faculty = [] } = useListFaculty();
  const { data: subjects = [] } = useListSubjects();
  const { data: classes = [] } = useListClasses();

  const [fromDate, setFromDate] = useState("2024-01-01");
  const [toDate, setToDate] = useState("2024-06-30");
  const [selectedClass, setSelectedClass] = useState("");
  const [reportGenerated, setReportGenerated] = useState(true);

  const branchData = Object.entries(
    students.reduce<Record<string, number>>((acc, s) => {
      acc[s.branch] = (acc[s.branch] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  const atRisk = Math.round(students.length * 0.18);
  const avgAttendance = 79;

  const handleExportCSV = () => {
    const rows = [
      ["Subject", "Present %", "Absent %"],
      ...SAMPLE_ATTENDANCE.map((r) => [r.subject, r.present, r.absent]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "attendance_report.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6" data-ocid="admin.reports.page">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Reports
          </h1>
          <p className="text-sm text-muted-foreground">
            Academic analytics and system reports
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => window.print()}
            data-ocid="admin.reports.print_button"
          >
            <Printer size={15} />
            Export PDF
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={handleExportCSV}
            data-ocid="admin.reports.export_button"
          >
            <Download size={15} />
            Export CSV
          </Button>
        </div>
      </div>

      {/* Summary KPIs */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        data-ocid="admin.reports.summary.card"
      >
        {[
          {
            label: "Total Students",
            value: students.length,
            color: "text-blue-600",
            bg: "bg-blue-50",
          },
          {
            label: "Active Faculty",
            value: faculty.length,
            color: "text-purple-600",
            bg: "bg-purple-50",
          },
          {
            label: "Avg Attendance",
            value: `${avgAttendance}%`,
            color: "text-emerald-600",
            bg: "bg-emerald-50",
          },
          {
            label: "At-Risk Students",
            value: atRisk,
            color: "text-red-600",
            bg: "bg-red-50",
          },
        ].map(({ label, value, color }) => (
          <div key={label} className="data-card">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {label}
            </p>
            <p className={`text-2xl font-bold font-display mt-1 ${color}`}>
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Attendance Report section */}
      <div
        className="data-card space-y-5"
        data-ocid="admin.reports.attendance.section"
      >
        <div className="flex items-center gap-3">
          <FileText size={18} className="text-primary" />
          <h2 className="font-semibold font-display text-foreground text-lg">
            Attendance Report
          </h2>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 items-end p-4 rounded-lg bg-muted/30 border border-border">
          <div className="space-y-1.5">
            <Label htmlFor="rep-from">From Date</Label>
            <Input
              id="rep-from"
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-44 bg-card"
              data-ocid="admin.reports.from_date_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="rep-to">To Date</Label>
            <Input
              id="rep-to"
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-44 bg-card"
              data-ocid="admin.reports.to_date_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="rep-class">Class</Label>
            <select
              id="rep-class"
              value={selectedClass}
              onChange={(e) => setSelectedClass(e.target.value)}
              className="h-9 w-44 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              data-ocid="admin.reports.class_select"
            >
              <option value="">All Classes</option>
              {classes.map((c) => (
                <option key={c.id.toString()} value={c.id.toString()}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <Button
            onClick={() => setReportGenerated(true)}
            data-ocid="admin.reports.generate_button"
          >
            Generate Report
          </Button>
        </div>

        {reportGenerated && (
          <div className="space-y-5">
            {/* Bar chart */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">
                Subject-wise Attendance (%)
              </h3>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart
                  data={SAMPLE_ATTENDANCE}
                  barSize={28}
                  margin={{ top: 5, right: 20, bottom: 5, left: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="oklch(var(--border))"
                  />
                  <XAxis dataKey="subject" tick={{ fontSize: 11 }} />
                  <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} unit="%" />
                  <Tooltip formatter={(v: number) => [`${v}%`, ""]} />
                  <Legend />
                  <Bar
                    dataKey="present"
                    name="Present %"
                    fill="oklch(0.42 0.18 141)"
                    radius={[3, 3, 0, 0]}
                  />
                  <Bar
                    dataKey="absent"
                    name="Absent %"
                    fill="oklch(0.55 0.22 25)"
                    radius={[3, 3, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Summary table */}
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3">
                Summary Table
              </h3>
              <div className="bordered-table">
                <table className="striped-table w-full text-sm">
                  <thead>
                    <tr className="bg-primary text-primary-foreground">
                      <th className="px-4 py-2.5 text-left text-xs uppercase">
                        Subject
                      </th>
                      <th className="px-4 py-2.5 text-center text-xs uppercase">
                        Total Classes
                      </th>
                      <th className="px-4 py-2.5 text-center text-xs uppercase">
                        Present %
                      </th>
                      <th className="px-4 py-2.5 text-center text-xs uppercase">
                        Absent %
                      </th>
                      <th className="px-4 py-2.5 text-center text-xs uppercase">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAMPLE_ATTENDANCE.map((row, idx) => (
                      <tr
                        key={row.subject}
                        data-ocid={`admin.reports.attendance.item.${idx + 1}`}
                        className="border-b border-border last:border-0"
                      >
                        <td className="px-4 py-2.5 font-mono text-xs font-medium">
                          {row.subject}
                        </td>
                        <td className="px-4 py-2.5 text-center">60</td>
                        <td className="px-4 py-2.5 text-center">
                          <span
                            className={
                              row.present >= 75
                                ? "text-emerald-600 font-semibold"
                                : "text-red-600 font-semibold"
                            }
                          >
                            {row.present}%
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-center text-muted-foreground">
                          {row.absent}%
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <span
                            className={
                              row.present >= 75
                                ? "status-badge-good"
                                : "status-badge-critical"
                            }
                          >
                            {row.present >= 75
                              ? "Satisfactory"
                              : "Below Threshold"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Performance Report */}
      <div
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        data-ocid="admin.reports.performance.section"
      >
        {/* CGPA distribution bar */}
        <div className="data-card">
          <h2 className="font-semibold font-display text-foreground mb-4">
            CGPA Distribution
          </h2>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              data={CGPA_DISTRIBUTION}
              barSize={32}
              margin={{ top: 5, right: 10, bottom: 25, left: 0 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(var(--border))"
              />
              <XAxis
                dataKey="range"
                tick={{ fontSize: 9 }}
                angle={-20}
                textAnchor="end"
              />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" name="Students" radius={[3, 3, 0, 0]}>
                {CGPA_DISTRIBUTION.map((entry, i) => (
                  <Cell key={entry.range} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Branch pie + system */}
        <div className="data-card">
          <h2 className="font-semibold font-display text-foreground mb-4">
            Branch Enrollment
          </h2>
          {branchData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={branchData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {branchData.map((entry, i) => (
                      <Cell key={entry.name} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [`${v} students`, ""]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="space-y-1.5 mt-2">
                {branchData.map(({ name, value }, i) => (
                  <div
                    key={name}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: COLORS[i % COLORS.length] }}
                      />
                      <span className="text-foreground">{name}</span>
                    </div>
                    <span className="text-muted-foreground font-medium">
                      {value} (
                      {Math.round((value / Math.max(students.length, 1)) * 100)}
                      %)
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="space-y-3 mt-2">
              {[
                { label: "Total Students", value: students.length },
                { label: "Active Faculty", value: faculty.length },
                { label: "Subjects Offered", value: subjects.length },
                { label: "Classes / Sections", value: classes.length },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-center justify-between py-2 border-b border-border last:border-0"
                >
                  <span className="text-sm text-muted-foreground">{label}</span>
                  <span className="font-bold text-foreground">{value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
