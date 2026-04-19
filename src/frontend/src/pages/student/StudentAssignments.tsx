const SAMPLE_ASSIGNMENTS = [
  {
    id: "a1",
    subject: "Data Structures & Algorithms",
    code: "CS301",
    title: "Binary Tree Implementation in C++",
    due: "Jan 25, 2025",
    status: "Pending",
    priority: "High",
  },
  {
    id: "a2",
    subject: "Database Management Systems",
    code: "CS302",
    title: "ER Diagram – Library Management",
    due: "Jan 28, 2025",
    status: "Submitted",
    priority: "Medium",
  },
  {
    id: "a3",
    subject: "Operating Systems",
    code: "CS303",
    title: "Process Scheduling Simulation Report",
    due: "Feb 5, 2025",
    status: "Pending",
    priority: "High",
  },
  {
    id: "a4",
    subject: "Computer Networks",
    code: "CS304",
    title: "TCP/IP Protocol Stack Analysis",
    due: "Feb 10, 2025",
    status: "Graded",
    priority: "Low",
  },
  {
    id: "a5",
    subject: "Software Engineering",
    code: "CS305",
    title: "Software Requirement Specification (SRS)",
    due: "Feb 15, 2025",
    status: "Pending",
    priority: "Medium",
  },
];

const STATUS_STYLE: Record<string, string> = {
  Pending: "status-badge-warning",
  Submitted: "status-badge-good",
  Graded: "status-badge-good",
  Overdue: "status-badge-critical",
};

const PRIORITY_STYLE: Record<string, string> = {
  High: "text-red-600 font-semibold",
  Medium: "text-amber-600 font-semibold",
  Low: "text-emerald-600 font-semibold",
};

export default function StudentAssignments() {
  const pending = SAMPLE_ASSIGNMENTS.filter(
    (a) => a.status === "Pending",
  ).length;
  const submitted = SAMPLE_ASSIGNMENTS.filter(
    (a) => a.status !== "Pending",
  ).length;

  return (
    <div className="p-6 space-y-6" data-ocid="student_assignments.page">
      <h1 className="text-2xl font-bold font-display text-foreground">
        Assignments
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          {
            label: "Total",
            value: SAMPLE_ASSIGNMENTS.length,
            color: "text-foreground",
          },
          { label: "Pending", value: pending, color: "text-amber-600" },
          {
            label: "Submitted / Graded",
            value: submitted,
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

      {/* Pending highlight */}
      {pending > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-700 font-medium">
          ⏰ You have {pending} assignment{pending > 1 ? "s" : ""} pending —
          submit before the due date to avoid penalties.
        </div>
      )}

      {/* Table */}
      <div className="data-card">
        <h2 className="font-semibold text-foreground mb-4">All Assignments</h2>
        <div className="bordered-table">
          <table className="striped-table w-full text-sm">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-4 py-2.5 text-left text-xs uppercase">#</th>
                <th className="px-4 py-2.5 text-left text-xs uppercase">
                  Subject
                </th>
                <th className="px-4 py-2.5 text-left text-xs uppercase">
                  Title
                </th>
                <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                  Due Date
                </th>
                <th className="px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell">
                  Priority
                </th>
                <th className="px-4 py-2.5 text-center text-xs uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ASSIGNMENTS.map((a, idx) => (
                <tr
                  key={a.id}
                  className="border-b border-border last:border-0"
                  data-ocid={`student_assignments.item.${idx + 1}`}
                >
                  <td className="px-4 py-3 text-muted-foreground font-mono text-xs">
                    {idx + 1}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-foreground">{a.subject}</p>
                    <p className="text-xs text-muted-foreground">{a.code}</p>
                  </td>
                  <td className="px-4 py-3 text-foreground">{a.title}</td>
                  <td className="px-4 py-3 text-center text-muted-foreground text-xs hidden sm:table-cell">
                    {a.due}
                  </td>
                  <td className="px-4 py-3 text-center hidden md:table-cell">
                    <span
                      className={`text-xs ${PRIORITY_STYLE[a.priority] ?? "text-foreground"}`}
                    >
                      {a.priority}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <span
                      className={
                        STATUS_STYLE[a.status] ?? "status-badge-warning"
                      }
                    >
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
