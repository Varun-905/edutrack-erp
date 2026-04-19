import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  CreditCard,
  TrendingUp,
} from "lucide-react";
import { AIChatbot } from "../../components/AIChatbot";
import {
  useAttendanceSummary,
  useCGPA,
  useFees,
  useMarks,
  useStudentProfile,
  useUpcomingEvents,
} from "../../hooks/useApi";
import { EventType } from "../../types";
import {
  formatCurrency,
  formatDate,
  getAttendanceBadgeClass,
  getAttendanceLabel,
} from "../../utils/attendance";

// Fallback sample data for demo
const SAMPLE_SUBJECTS = [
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

const SAMPLE_SCHEDULE = [
  { time: "09:00 AM", code: "CS301", title: "Data Structures & Algorithms" },
  { time: "11:00 AM", code: "CS302", title: "Database Management Systems" },
  { time: "02:00 PM", code: "CS304", title: "Computer Networks" },
];

const EVENT_TYPE_COLORS: Record<string, string> = {
  [EventType.academic]: "bg-blue-100 text-blue-700",
  [EventType.cultural]: "bg-purple-100 text-purple-700",
  [EventType.sports]: "bg-emerald-100 text-emerald-700",
  [EventType.social]: "bg-amber-100 text-amber-700",
  [EventType.other]: "bg-muted text-muted-foreground",
};

export default function StudentDashboard() {
  const { data: profile, isLoading: profileLoading } = useStudentProfile();
  const { data: attendance = [], isLoading: attLoading } =
    useAttendanceSummary();
  const { data: cgpa, isLoading: cgpaLoading } = useCGPA(BigInt(5), "2024-25");
  const { data: fees = [] } = useFees();
  const { data: events = [] } = useUpcomingEvents();
  const { data: marks = [] } = useMarks();

  const displayAttendance =
    attendance.length > 0 ? attendance : SAMPLE_SUBJECTS;
  const totalDue = fees.reduce((s, f) => s + f.dueAmount, 0) || 18500;
  const overallPct =
    displayAttendance.reduce((s, a) => s + a.percentage, 0) /
    Math.max(displayAttendance.length, 1);
  const atRisk = displayAttendance.filter((s) => s.isAtRisk);

  return (
    <div className="p-6 space-y-6" data-ocid="student_dashboard.page">
      {/* Welcome banner */}
      <div className="rounded-lg bg-primary px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-primary-foreground">
            {profileLoading
              ? "Loading…"
              : `Welcome back, ${profile?.name ?? "Rahul Sharma"} 👋`}
          </h1>
          <p className="text-primary-foreground/75 text-sm mt-0.5">
            {profile?.rollNumber ?? "22B81A0501"} &bull;{" "}
            {profile?.branch ?? "Computer Science & Engineering"} &bull;{" "}
            {profile?.academicYear ?? "2024-25"}
          </p>
        </div>
        <BookOpen
          size={36}
          className="text-primary-foreground/30 hidden md:block"
        />
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          {
            icon: TrendingUp,
            label: "Overall Attendance",
            value: `${Math.round(overallPct)}%`,
            sub: overallPct >= 75 ? "Eligible for exams" : "⚠ Below 75%",
            color:
              overallPct >= 75
                ? "bg-emerald-100 text-emerald-700"
                : "bg-red-100 text-red-700",
            id: "student_dashboard.attendance.card",
          },
          {
            icon: BookOpen,
            label: "CGPA",
            value: cgpaLoading ? "…" : (cgpa?.cgpa?.toFixed(2) ?? "8.40"),
            sub: "Semester 5 · 2024-25",
            color: "bg-blue-100 text-blue-700",
            id: "student_dashboard.cgpa.card",
          },
          {
            icon: CreditCard,
            label: "Fees Due",
            value: formatCurrency(totalDue),
            sub: "Due by Dec 31, 2024",
            color:
              totalDue > 0
                ? "bg-amber-100 text-amber-700"
                : "bg-emerald-100 text-emerald-700",
            id: "student_dashboard.fees.card",
          },
          {
            icon: CalendarDays,
            label: "Upcoming Events",
            value: String(events.length || 3),
            sub: "This month",
            color: "bg-purple-100 text-purple-700",
            id: "student_dashboard.events.card",
          },
        ].map(({ icon: Icon, label, value, sub, color, id }) => (
          <div
            className="data-card flex items-start gap-4"
            key={label}
            data-ocid={id}
          >
            <div
              className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${color}`}
            >
              <Icon size={20} />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                {label}
              </p>
              <p className="text-2xl font-bold text-foreground leading-tight mt-0.5">
                {value}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
            </div>
          </div>
        ))}
      </div>

      {/* At-risk alert */}
      {atRisk.length > 0 && (
        <div
          className="rounded-lg border border-red-200 bg-red-50 p-4 flex items-start gap-3"
          data-ocid="student_dashboard.at_risk.panel"
        >
          <AlertTriangle size={18} className="text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-700">
              Attendance Alert — {atRisk.length} subject
              {atRisk.length > 1 ? "s" : ""} below 75%
            </p>
            <p className="text-xs text-red-600 mt-0.5">
              {atRisk.map((s) => s.subjectName).join(", ")} — risk of exam
              disqualification.
            </p>
          </div>
        </div>
      )}

      {/* Bottom grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's schedule */}
        <div className="data-card">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">Today's Schedule</h2>
            <Link
              to="/student/calendar"
              className="text-xs text-primary hover:underline"
              data-ocid="student_dashboard.schedule.view_all_link"
            >
              View All
            </Link>
          </div>
          <div className="space-y-2">
            {SAMPLE_SCHEDULE.map((s, i) => (
              <div
                key={s.code}
                className={`flex items-center gap-3 p-2.5 rounded-md border ${i === 0 ? "border-primary/30 bg-primary/5" : "border-border bg-muted/20"}`}
                data-ocid={`student_dashboard.schedule.item.${i + 1}`}
              >
                <span className="text-xs font-mono text-muted-foreground w-16 shrink-0">
                  {s.time}
                </span>
                <div className="w-0.5 h-8 bg-primary/30 rounded shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">
                    {s.code}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">
                    {s.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Attendance table */}
        <div className="data-card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground">
              Current Course Attendance
            </h2>
            <Link
              to="/student/attendance"
              className="text-xs text-primary hover:underline"
              data-ocid="student_dashboard.attendance.view_all_link"
            >
              View All
            </Link>
          </div>
          {attLoading ? (
            <div
              className="space-y-2"
              data-ocid="student_dashboard.attendance.loading_state"
            >
              {["a", "b", "c", "d"].map((k) => (
                <Skeleton key={k} className="h-10 w-full" />
              ))}
            </div>
          ) : (
            <div className="bordered-table">
              <table className="striped-table w-full text-sm">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="px-3 py-2.5 text-left text-xs uppercase tracking-wide">
                      Subject
                    </th>
                    <th className="px-3 py-2.5 text-center text-xs uppercase tracking-wide">
                      H
                    </th>
                    <th className="px-3 py-2.5 text-center text-xs uppercase tracking-wide">
                      A
                    </th>
                    <th className="px-3 py-2.5 text-center text-xs uppercase tracking-wide">
                      %
                    </th>
                    <th className="px-3 py-2.5 text-center text-xs uppercase tracking-wide hidden sm:table-cell">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {displayAttendance.slice(0, 6).map((row, idx) => (
                    <tr
                      key={row.subjectId.toString()}
                      className="border-b border-border last:border-0"
                      data-ocid={`student_dashboard.attendance.item.${idx + 1}`}
                    >
                      <td className="px-3 py-2 font-medium text-foreground truncate max-w-[200px]">
                        {row.subjectName}
                      </td>
                      <td className="px-3 py-2 text-center text-muted-foreground">
                        {row.totalClasses.toString()}
                      </td>
                      <td className="px-3 py-2 text-center text-muted-foreground">
                        {row.attendedClasses.toString()}
                      </td>
                      <td className="px-3 py-2 text-center">
                        <span
                          className={getAttendanceBadgeClass(row.percentage)}
                        >
                          {Math.round(row.percentage)}%
                        </span>
                      </td>
                      <td className="px-3 py-2 text-center hidden sm:table-cell">
                        <span
                          className={
                            row.percentage >= 90
                              ? "text-emerald-600"
                              : row.percentage >= 75
                                ? "text-amber-600"
                                : "text-red-600"
                          }
                        >
                          {getAttendanceLabel(row.percentage)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Upcoming events + recent marks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="data-card"
          data-ocid="student_dashboard.upcoming_events.card"
        >
          <h2 className="font-semibold text-foreground mb-4">
            Upcoming Events
          </h2>
          {events.length === 0 ? (
            <div className="space-y-3">
              {[
                {
                  title: "Mid-Semester Examinations",
                  date: "Jan 15, 2025",
                  type: EventType.academic,
                },
                {
                  title: "Annual Tech Fest – TechVision 2025",
                  date: "Jan 22, 2025",
                  type: EventType.cultural,
                },
                {
                  title: "Sports Day – Inter-Branch Tournament",
                  date: "Feb 1, 2025",
                  type: EventType.sports,
                },
              ].map((ev, idx) => (
                <div
                  key={ev.title}
                  className="flex items-start gap-3 p-3 rounded-md bg-muted/30 border border-border"
                  data-ocid={`student_dashboard.event.item.${idx + 1}`}
                >
                  <div className="w-9 h-9 rounded-md bg-primary/10 flex flex-col items-center justify-center shrink-0">
                    <span className="text-[9px] text-primary font-bold">
                      {ev.date.split(" ")[0]}
                    </span>
                    <span className="text-sm font-bold text-primary leading-none">
                      {ev.date.split(" ")[1].replace(",", "")}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {ev.title}
                    </p>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${EVENT_TYPE_COLORS[ev.type]}`}
                    >
                      {ev.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {events.slice(0, 3).map((ev, idx) => (
                <div
                  key={ev.id.toString()}
                  className="flex items-start gap-3 p-3 rounded-md bg-muted/30 border border-border"
                  data-ocid={`student_dashboard.event.item.${idx + 1}`}
                >
                  <div className="w-9 h-9 rounded-md bg-primary/10 flex flex-col items-center justify-center shrink-0">
                    <span className="text-[9px] text-primary font-bold uppercase">
                      {new Date(
                        Number(ev.date / BigInt(1_000_000)),
                      ).toLocaleString("en", { month: "short" })}
                    </span>
                    <span className="text-sm font-bold text-primary leading-none">
                      {new Date(Number(ev.date / BigInt(1_000_000))).getDate()}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {ev.title}
                    </p>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${EVENT_TYPE_COLORS[ev.eventType] ?? ""}`}
                    >
                      {ev.eventType}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div
          className="data-card"
          data-ocid="student_dashboard.recent_marks.card"
        >
          <h2 className="font-semibold text-foreground mb-4">Recent Marks</h2>
          {marks.length === 0 ? (
            <div className="space-y-2">
              {[
                {
                  subject: "Data Structures & Algorithms",
                  internal: 28,
                  external: 68,
                  total: 96,
                  grade: "O",
                },
                {
                  subject: "Database Management Systems",
                  internal: 25,
                  external: 60,
                  total: 85,
                  grade: "A+",
                },
                {
                  subject: "Computer Networks",
                  internal: 22,
                  external: 55,
                  total: 77,
                  grade: "A",
                },
                {
                  subject: "Operating Systems",
                  internal: 20,
                  external: 48,
                  total: 68,
                  grade: "B+",
                },
              ].map((m, idx) => (
                <div
                  key={m.subject}
                  className="flex items-center justify-between p-3 rounded-md bg-muted/30 border border-border"
                  data-ocid={`student_dashboard.mark.item.${idx + 1}`}
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {m.subject}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Int: {m.internal} · Ext: {m.external}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">
                      {m.total}
                      <span className="text-muted-foreground font-normal text-xs">
                        /100
                      </span>
                    </p>
                    <Badge variant="outline" className="text-[10px]">
                      {m.grade}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2">
              {marks.slice(0, 4).map((m, idx) => (
                <div
                  key={m.id.toString()}
                  className="flex items-center justify-between p-3 rounded-md bg-muted/30 border border-border"
                  data-ocid={`student_dashboard.mark.item.${idx + 1}`}
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Subject #{m.subjectId.toString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Sem {m.semester.toString()} · {m.academicYear}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-foreground">
                      {m.totalMarks.toFixed(0)}
                      <span className="text-muted-foreground font-normal text-xs">
                        /100
                      </span>
                    </p>
                    <Badge variant="outline" className="text-[10px]">
                      {m.grade}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <AIChatbot />
    </div>
  );
}
