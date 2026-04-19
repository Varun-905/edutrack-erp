import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  CheckSquare,
  TrendingUp,
  Users,
} from "lucide-react";
import {
  useAtRiskStudents,
  useFacultyProfile,
  useListStudents,
  useMySubjects,
} from "../../hooks/useApi";
import { getAttendanceBadgeClass } from "../../utils/attendance";

const SAMPLE_SESSIONS = [
  {
    time: "09:00 AM",
    code: "CS301",
    name: "Data Structures",
    room: "Room 201",
  },
  { time: "11:00 AM", code: "CS302", name: "Algorithms", room: "Lab 3" },
  {
    time: "02:00 PM",
    code: "CS401",
    name: "Machine Learning",
    room: "Room 105",
  },
];

export default function FacultyDashboard() {
  const { data: profile } = useFacultyProfile();
  const { data: students = [], isLoading: studentsLoading } = useListStudents();
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();
  const { data: atRisk = [] } = useAtRiskStudents(BigInt(1));

  const avgAttendance = subjects.length > 0 ? 78.4 : 0;

  const metrics = [
    {
      label: "Total Students",
      value: studentsLoading ? null : students.length,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "My Subjects",
      value: subjectsLoading ? null : subjects.length,
      icon: BookOpen,
      color: "text-primary",
      bg: "bg-primary/10",
    },
    {
      label: "At-Risk Students",
      value: studentsLoading
        ? null
        : atRisk.length || Math.floor(students.length * 0.12),
      icon: AlertTriangle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
    {
      label: "Avg Attendance",
      value: studentsLoading ? null : `${avgAttendance}%`,
      icon: TrendingUp,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
  ];

  return (
    <div className="p-6 space-y-6" data-ocid="faculty.dashboard.page">
      {/* Header */}
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Welcome, {profile?.name ?? "Faculty"}
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {profile?.designation ?? "Lecturer"} ·{" "}
            {profile?.department ?? "Computer Science"}
          </p>
        </div>
        <div className="flex gap-2">
          <Link to="/faculty/attendance">
            <Button size="sm" data-ocid="faculty.mark_attendance.button">
              <CheckSquare size={14} className="mr-1.5" />
              Mark Attendance
            </Button>
          </Link>
          <Link to="/faculty/analytics">
            <Button
              variant="outline"
              size="sm"
              data-ocid="faculty.view_analytics.button"
            >
              <TrendingUp size={14} className="mr-1.5" />
              Analytics
            </Button>
          </Link>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(({ label, value, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="data-card"
            data-ocid={`faculty.metric.${label.toLowerCase().replace(/\s+/g, "_")}.card`}
          >
            <div className="flex items-center justify-between mb-3">
              <div
                className={`w-8 h-8 rounded-md ${bg} flex items-center justify-center`}
              >
                <Icon size={16} className={color} />
              </div>
            </div>
            <p className="text-xs text-muted-foreground uppercase tracking-wide">
              {label}
            </p>
            {value === null ? (
              <Skeleton className="h-8 w-16 mt-1" />
            ) : (
              <p className={`text-3xl font-bold font-display mt-1 ${color}`}>
                {value}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Today's sessions + subjects grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <div className="data-card" data-ocid="faculty.todays_sessions.card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold font-display text-foreground">
              Today's Sessions
            </h2>
            <Badge variant="outline" className="text-xs">
              {new Date().toLocaleDateString("en-IN", {
                weekday: "short",
                month: "short",
                day: "numeric",
              })}
            </Badge>
          </div>
          <div className="space-y-2">
            {SAMPLE_SESSIONS.map((s, idx) => (
              <div
                key={s.code}
                className="flex items-center gap-3 p-3 rounded-md border border-border bg-muted/30 hover:bg-muted/60 transition-smooth"
                data-ocid={`faculty.session.item.${idx + 1}`}
              >
                <div className="w-16 shrink-0 text-xs font-mono text-muted-foreground">
                  {s.time}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {s.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {s.code} · {s.room}
                  </p>
                </div>
                <Link to="/faculty/attendance">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs h-7 px-2"
                  >
                    Mark
                  </Button>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Quick actions */}
        <div className="data-card" data-ocid="faculty.quick_actions.card">
          <h2 className="font-semibold font-display text-foreground mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {[
              {
                label: "Mark Attendance",
                desc: "Record today's class attendance",
                href: "/faculty/attendance",
                icon: CheckSquare,
                variant: "default" as const,
              },
              {
                label: "Upload Marks",
                desc: "Enter internal & external marks",
                href: "/faculty/marks",
                icon: BookOpen,
                variant: "outline" as const,
              },
              {
                label: "View Analytics",
                desc: "Student-wise attendance reports",
                href: "/faculty/analytics",
                icon: TrendingUp,
                variant: "outline" as const,
              },
              {
                label: "AI Insights",
                desc: "Get AI-powered risk alerts",
                href: "/faculty/ai-insights",
                icon: AlertTriangle,
                variant: "outline" as const,
              },
            ].map(({ label, desc, href, icon: Icon, variant }) => (
              <Link key={href} to={href}>
                <button
                  type="button"
                  data-ocid={`faculty.quickaction.${label.toLowerCase().replace(/\s+/g, "_")}`}
                  className={`w-full flex items-center gap-3 p-3 rounded-md border transition-smooth text-left
                    ${
                      variant === "default"
                        ? "bg-primary text-primary-foreground border-primary hover:bg-primary/90"
                        : "bg-card border-border hover:bg-muted/40"
                    }`}
                >
                  <Icon size={16} className="shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold">{label}</p>
                    <p
                      className={`text-xs ${variant === "default" ? "text-primary-foreground/70" : "text-muted-foreground"}`}
                    >
                      {desc}
                    </p>
                  </div>
                </button>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Subjects table */}
      <div className="data-card" data-ocid="faculty.subjects.card">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold font-display text-foreground">
            My Subjects
          </h2>
          <span className="text-xs text-muted-foreground">
            {subjects.length} assigned
          </span>
        </div>
        <div className="bordered-table">
          <table className="striped-table w-full text-sm">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                  Code
                </th>
                <th className="px-4 py-2.5 text-left text-xs uppercase tracking-wide">
                  Subject
                </th>
                <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden sm:table-cell">
                  Credits
                </th>
                <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell">
                  Semester
                </th>
                <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide hidden md:table-cell">
                  Branch
                </th>
                <th className="px-4 py-2.5 text-center text-xs uppercase tracking-wide">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {subjectsLoading
                ? ["a", "b", "c"].map((k) => (
                    <tr key={k}>
                      <td colSpan={6} className="px-4 py-3">
                        <Skeleton className="h-5 w-full" />
                      </td>
                    </tr>
                  ))
                : subjects.map((s, idx) => {
                    const pct = 70 + ((idx * 7) % 25);
                    return (
                      <tr
                        key={s.id.toString()}
                        data-ocid={`faculty.subject.item.${idx + 1}`}
                        className="border-b border-border last:border-0"
                      >
                        <td className="px-4 py-2.5 font-mono text-xs font-medium">
                          {s.code}
                        </td>
                        <td className="px-4 py-2.5 font-medium text-foreground">
                          {s.name}
                        </td>
                        <td className="px-4 py-2.5 text-center text-muted-foreground hidden sm:table-cell">
                          {s.credits.toString()}
                        </td>
                        <td className="px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell">
                          Sem {s.semester.toString()}
                        </td>
                        <td className="px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell">
                          {s.branch}
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <span className={getAttendanceBadgeClass(pct)}>
                            {pct}%
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              {!subjectsLoading && subjects.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-muted-foreground"
                    data-ocid="faculty.subjects.empty_state"
                  >
                    No subjects assigned
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
