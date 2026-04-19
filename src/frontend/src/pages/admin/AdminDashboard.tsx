import { Skeleton } from "@/components/ui/skeleton";
import {
  Activity,
  AlertTriangle,
  BookOpen,
  GraduationCap,
  School,
  TrendingUp,
  Users,
} from "lucide-react";
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import {
  useListClasses,
  useListFaculty,
  useListStudents,
  useListSubjects,
} from "../../hooks/useApi";

const BRANCH_COLORS = ["#16a34a", "#2563eb", "#d97706", "#7c3aed", "#0891b2"];

export default function AdminDashboard() {
  const { data: students = [], isLoading: sLoad } = useListStudents();
  const { data: faculty = [], isLoading: fLoad } = useListFaculty();
  const { data: subjects = [] } = useListSubjects();
  const { data: classes = [] } = useListClasses();

  const atRiskCount = Math.round(students.length * 0.18);

  const metrics = [
    {
      label: "Total Students",
      value: students.length,
      icon: GraduationCap,
      color: "text-blue-600",
      bg: "bg-blue-50",
      loading: sLoad,
    },
    {
      label: "Faculty Members",
      value: faculty.length,
      icon: Users,
      color: "text-purple-600",
      bg: "bg-purple-50",
      loading: fLoad,
    },
    {
      label: "Total Subjects",
      value: subjects.length,
      icon: BookOpen,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      loading: false,
    },
    {
      label: "At-Risk Students",
      value: atRiskCount,
      icon: AlertTriangle,
      color: "text-red-600",
      bg: "bg-red-50",
      loading: sLoad,
    },
  ];

  const branchData = Object.entries(
    students.reduce<Record<string, number>>((acc, s) => {
      acc[s.branch] = (acc[s.branch] ?? 0) + 1;
      return acc;
    }, {}),
  ).map(([name, value]) => ({ name, value }));

  const systemStatus = [
    { label: "Total Classes", value: classes.length, icon: School },
    { label: "Subjects Offered", value: subjects.length, icon: BookOpen },
    { label: "Active Sessions", value: faculty.length, icon: Activity },
    { label: "Growth This Year", value: "+12%", icon: TrendingUp },
  ];

  return (
    <div className="p-6 space-y-6" data-ocid="admin.dashboard.page">
      {/* Page header */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Overview of HITAM ERP system statistics
          </p>
        </div>
        <span className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full font-medium">
          Academic Year 2023–24
        </span>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(({ label, value, icon: Icon, color, bg, loading }) => (
          <div
            key={label}
            className="data-card flex flex-col gap-3"
            data-ocid={`admin.metric.${label.toLowerCase().replace(/[\s-]+/g, "_")}.card`}
          >
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
                {label}
              </p>
              <span className={`p-2 rounded-lg ${bg}`}>
                <Icon size={16} className={color} />
              </span>
            </div>
            {loading ? (
              <Skeleton className="h-9 w-16" />
            ) : (
              <p className={`text-3xl font-bold font-display ${color}`}>
                {value}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Recent students table */}
        <div className="data-card xl:col-span-2">
          <h2 className="font-semibold font-display text-foreground mb-4">
            Recent Students
          </h2>
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Roll No
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Name
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase hidden sm:table-cell">
                    Branch
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell">
                    Year
                  </th>
                </tr>
              </thead>
              <tbody>
                {sLoad
                  ? ["a", "b", "c", "d", "e"].map((k) => (
                      <tr key={k}>
                        <td colSpan={4} className="px-4 py-2">
                          <Skeleton className="h-5 w-full" />
                        </td>
                      </tr>
                    ))
                  : students.slice(0, 6).map((s, idx) => (
                      <tr
                        key={s.id.toString()}
                        data-ocid={`admin.recent_student.item.${idx + 1}`}
                        className="border-b border-border last:border-0"
                      >
                        <td className="px-4 py-2.5 font-mono text-xs">
                          {s.rollNumber}
                        </td>
                        <td className="px-4 py-2.5 font-medium">{s.name}</td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">
                          {s.branch}
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden md:table-cell">
                          {s.academicYear}
                        </td>
                      </tr>
                    ))}
                {!sLoad && students.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="px-4 py-8 text-center text-muted-foreground"
                      data-ocid="admin.students.empty_state"
                    >
                      No students enrolled yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Branch distribution pie */}
        <div className="data-card flex flex-col">
          <h2 className="font-semibold font-display text-foreground mb-4">
            Branch Distribution
          </h2>
          {branchData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={160}>
                <PieChart>
                  <Pie
                    data={branchData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {branchData.map((entry, i) => (
                      <Cell
                        key={entry.name}
                        fill={BRANCH_COLORS[i % BRANCH_COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => [`${v} students`, ""]} />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-2 space-y-1.5">
                {branchData.map(({ name, value }, i) => (
                  <div
                    key={name}
                    className="flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{
                          backgroundColor:
                            BRANCH_COLORS[i % BRANCH_COLORS.length],
                        }}
                      />
                      <span className="text-foreground truncate max-w-[100px]">
                        {name}
                      </span>
                    </div>
                    <span className="text-muted-foreground font-medium">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p
              className="text-sm text-muted-foreground text-center py-8"
              data-ocid="admin.branch.empty_state"
            >
              No student data available
            </p>
          )}
        </div>
      </div>

      {/* System status & faculty table */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="data-card">
          <h2 className="font-semibold font-display text-foreground mb-4">
            System Status
          </h2>
          <div className="space-y-3">
            {systemStatus.map(({ label, value, icon: Icon }) => (
              <div
                key={label}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Icon size={14} />
                  <span>{label}</span>
                </div>
                <span className="font-bold text-foreground text-sm">
                  {value}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="data-card xl:col-span-2">
          <h2 className="font-semibold font-display text-foreground mb-4">
            Faculty Overview
          </h2>
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Name
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase hidden sm:table-cell">
                    Designation
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell">
                    Department
                  </th>
                </tr>
              </thead>
              <tbody>
                {fLoad
                  ? ["a", "b", "c"].map((k) => (
                      <tr key={k}>
                        <td colSpan={3} className="px-4 py-2">
                          <Skeleton className="h-5 w-full" />
                        </td>
                      </tr>
                    ))
                  : faculty.slice(0, 5).map((f, idx) => (
                      <tr
                        key={f.id.toString()}
                        data-ocid={`admin.recent_faculty.item.${idx + 1}`}
                        className="border-b border-border last:border-0"
                      >
                        <td className="px-4 py-2.5 font-medium">{f.name}</td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">
                          {f.designation}
                        </td>
                        <td className="px-4 py-2.5 text-muted-foreground hidden md:table-cell">
                          {f.department}
                        </td>
                      </tr>
                    ))}
                {!fLoad && faculty.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      className="px-4 py-8 text-center text-muted-foreground"
                      data-ocid="admin.faculty.empty_state"
                    >
                      No faculty added yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
