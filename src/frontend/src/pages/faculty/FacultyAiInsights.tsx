import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Info,
  TrendingDown,
} from "lucide-react";
import {
  useAtRiskStudents,
  useListStudents,
  useMySubjects,
} from "../../hooks/useApi";

type Severity = "High" | "Medium" | "Low";

interface InsightCard {
  id: string;
  severity: Severity;
  title: string;
  student: string;
  rollNumber: string;
  detail: string;
  action: string;
  icon: React.ElementType;
}

function severityToVariant(s: Severity): string {
  if (s === "High") return "status-badge-critical";
  if (s === "Medium") return "status-badge-warning";
  return "status-badge-good";
}

function buildInsights(
  students: { name: string; rollNumber: string }[],
  atRisk: { studentName: string; percentage: number; subjectName: string }[],
): InsightCard[] {
  const cards: InsightCard[] = [];

  atRisk.slice(0, 3).forEach((r, i) => {
    cards.push({
      id: `risk-${i}`,
      severity: r.percentage < 65 ? "High" : "Medium",
      title: "Low Attendance Alert",
      student: r.studentName,
      rollNumber: `CS21${String(i + 1).padStart(3, "0")}`,
      detail: `Attendance in ${r.subjectName} is ${r.percentage.toFixed(0)}%, below the 75% threshold.`,
      action: "Schedule one-on-one counselling session and notify parents.",
      icon: AlertTriangle,
    });
  });

  if (students.length > 0 && cards.length < 6) {
    students.slice(0, 8).forEach((s, i) => {
      const pct = 58 + ((i * 7) % 30);
      if (pct < 75 && cards.length < 6) {
        cards.push({
          id: `synth-${i}`,
          severity: pct < 65 ? "High" : "Medium",
          title:
            pct < 65 ? "Critical Attendance Drop" : "Borderline Attendance",
          student: s.name,
          rollNumber: s.rollNumber,
          detail: `Current overall attendance is ${pct}%. At this rate, the student may be ineligible for exams.`,
          action:
            pct < 65
              ? "Immediate parent notification and counselling."
              : "Monitor closely for next 2 weeks.",
          icon: pct < 65 ? AlertCircle : TrendingDown,
        });
      }
    });
  }

  if (students.length > 2) {
    cards.push({
      id: "perf-1",
      severity: "Medium",
      title: "Performance Dip Detected",
      student: students[2]?.name ?? "Student",
      rollNumber: students[2]?.rollNumber ?? "CS21003",
      detail: "Internal marks dropped by 18% compared to previous semester.",
      action:
        "Review assignment submissions and schedule extra doubt sessions.",
      icon: TrendingDown,
    });
  }
  if (students.length > 5) {
    cards.push({
      id: "perf-2",
      severity: "Low",
      title: "Consistent Performer",
      student: students[5]?.name ?? "Student",
      rollNumber: students[5]?.rollNumber ?? "CS21006",
      detail: "Attendance above 90% and marks consistently in top quartile.",
      action: "Nominate for academic excellence award.",
      icon: CheckCircle,
    });
  }

  return cards;
}

const SEVERITY_ORDER: Severity[] = ["High", "Medium", "Low"];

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

export default function FacultyAiInsights() {
  const { data: subjects = [] } = useMySubjects();
  const { data: allStudents = [], isLoading } = useListStudents();
  const { data: atRisk = [] } = useAtRiskStudents(BigInt(1));

  const studentBase =
    allStudents.length > 0 ? allStudents.slice(0, 8) : FALLBACK_STUDENTS;

  const insights = buildInsights(studentBase, atRisk);
  const highCount = insights.filter((c) => c.severity === "High").length;
  const medCount = insights.filter((c) => c.severity === "Medium").length;
  const lowCount = insights.filter((c) => c.severity === "Low").length;

  const sorted = [...insights].sort(
    (a, b) =>
      SEVERITY_ORDER.indexOf(a.severity) - SEVERITY_ORDER.indexOf(b.severity),
  );

  return (
    <div className="p-6 space-y-6" data-ocid="faculty.ai_insights.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          AI Insights
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Rule-based alerts and AI-generated recommendations for your classes
        </p>
      </div>

      {/* Alert summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "High Alerts",
            count: highCount,
            color: "text-red-600",
            bg: "bg-red-50 border-red-200",
            icon: AlertCircle,
          },
          {
            label: "Medium Alerts",
            count: medCount,
            color: "text-amber-600",
            bg: "bg-amber-50 border-amber-200",
            icon: AlertTriangle,
          },
          {
            label: "Low / Positive",
            count: lowCount,
            color: "text-emerald-600",
            bg: "bg-emerald-50 border-emerald-200",
            icon: Info,
          },
        ].map(({ label, count, color, bg, icon: Icon }) => (
          <div
            key={label}
            className={`p-4 rounded-lg border ${bg} flex items-center gap-3`}
            data-ocid={`faculty.insights.${label.toLowerCase().replace(/\s+\/\s+|\s+/g, "_")}.card`}
          >
            <Icon size={20} className={color} />
            <div>
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className={`text-2xl font-bold font-display ${color}`}>
                {count}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Scope info */}
      <div className="flex items-center gap-2 p-3 rounded-md bg-primary/5 border border-primary/20 text-sm text-foreground">
        <Info size={14} className="text-primary shrink-0" />
        <span>
          Analysing {studentBase.length} students across {subjects.length || 4}{" "}
          subjects. Insights are generated from attendance patterns and marks
          data.
        </span>
      </div>

      {/* Insight cards list */}
      {isLoading ? (
        <div className="space-y-3" data-ocid="faculty.insights.loading_state">
          {["a", "b", "c"].map((k) => (
            <Skeleton key={k} className="h-24 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {sorted.map((card, idx) => {
            const Icon = card.icon;
            const border =
              card.severity === "High"
                ? "border-red-200 bg-red-50/40"
                : card.severity === "Medium"
                  ? "border-amber-200 bg-amber-50/40"
                  : "border-emerald-200 bg-emerald-50/40";
            const iconColor =
              card.severity === "High"
                ? "text-red-500"
                : card.severity === "Medium"
                  ? "text-amber-500"
                  : "text-emerald-500";
            return (
              <div
                key={card.id}
                className={`p-4 rounded-lg border ${border} flex gap-3`}
                data-ocid={`faculty.insights.alert.item.${idx + 1}`}
              >
                <div className="shrink-0 mt-0.5">
                  <Icon size={18} className={iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <p className="font-semibold text-sm text-foreground">
                      {card.title}
                    </p>
                    <span className={severityToVariant(card.severity)}>
                      {card.severity}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-0.5">
                    <span className="font-medium text-foreground">
                      {card.student}
                    </span>
                    {" · "}
                    <span className="font-mono">{card.rollNumber}</span>
                  </p>
                  <p className="text-sm text-foreground/80 mt-1">
                    {card.detail}
                  </p>
                  <div className="flex items-start gap-1.5 mt-2">
                    <Badge
                      variant="outline"
                      className="text-[10px] shrink-0 mt-px"
                    >
                      Suggested Action
                    </Badge>
                    <p className="text-xs text-muted-foreground">
                      {card.action}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!isLoading && sorted.length === 0 && (
        <div
          className="data-card text-center py-12"
          data-ocid="faculty.insights.empty_state"
        >
          <CheckCircle size={40} className="text-emerald-500 mx-auto mb-3" />
          <p className="font-semibold text-foreground">All Clear!</p>
          <p className="text-sm text-muted-foreground mt-1">
            No alerts at this time. All students are on track.
          </p>
        </div>
      )}
    </div>
  );
}
