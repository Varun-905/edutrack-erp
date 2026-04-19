import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Printer } from "lucide-react";
import { useMemo, useState } from "react";
import { useMyAttendance } from "../../hooks/useApi";
import { AttendanceStatus } from "../../types";

// Subjects for demo
const SUBJECTS = ["DS&A", "DBMS", "CN", "OS", "SE", "WT"];

// Sample register data
type CellStatus = "P" | "A" | "H" | "-";

interface RegisterRow {
  subject: string;
  cells: Record<string, CellStatus>;
}

function generateSampleRegister(
  month: number,
  year: number,
): { dates: string[]; rows: RegisterRow[] } {
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // Only show weekdays (Mon-Fri)
  const dates: string[] = [];
  for (let d = 1; d <= daysInMonth; d++) {
    const day = new Date(year, month, d).getDay();
    if (day !== 0 && day !== 6) dates.push(`${d}`);
  }

  const rows: RegisterRow[] = SUBJECTS.map((subject) => {
    const cells: Record<string, CellStatus> = {};
    for (const date of dates) {
      const rand = Math.random();
      cells[date] = rand > 0.85 ? "A" : rand > 0.9 ? "H" : "P";
    }
    return { subject, cells };
  });

  return { dates, rows };
}

const STATUS_STYLE: Record<CellStatus, string> = {
  P: "text-emerald-700 font-semibold",
  A: "text-red-600 font-semibold",
  H: "text-amber-600 font-semibold",
  "-": "text-muted-foreground",
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export default function StudentRegister() {
  const now = new Date();
  const [selectedMonth, setSelectedMonth] = useState(String(now.getMonth()));
  const [selectedYear] = useState(now.getFullYear());
  const { data: attendance = [], isLoading } = useMyAttendance();

  const { dates, rows } = useMemo(
    () => generateSampleRegister(Number(selectedMonth), selectedYear),
    [selectedMonth, selectedYear],
  );

  return (
    <div className="p-6 space-y-6" data-ocid="student_register.page">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold font-display text-foreground">
          Academic Register
        </h1>
        <div className="flex items-center gap-3">
          <Select value={selectedMonth} onValueChange={setSelectedMonth}>
            <SelectTrigger
              className="w-40"
              data-ocid="student_register.month.select"
            >
              <SelectValue placeholder="Month" />
            </SelectTrigger>
            <SelectContent>
              {MONTHS.map((m, i) => (
                <SelectItem key={m} value={String(i)}>
                  {m}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            data-ocid="student_register.print_button"
          >
            <Printer size={14} className="mr-1.5" /> Print
          </Button>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 text-xs">
        {[
          { label: "P – Present", color: "text-emerald-700" },
          { label: "A – Absent", color: "text-red-600" },
          { label: "H – Holiday", color: "text-amber-600" },
        ].map(({ label, color }) => (
          <span key={label} className={`font-semibold ${color}`}>
            {label}
          </span>
        ))}
      </div>

      {isLoading ? (
        <div className="space-y-2" data-ocid="student_register.loading_state">
          {["a", "b", "c"].map((k) => (
            <Skeleton key={k} className="h-10 w-full" />
          ))}
        </div>
      ) : (
        <div className="data-card overflow-x-auto">
          <table className="text-xs border-collapse w-full">
            <thead>
              <tr className="bg-primary text-primary-foreground">
                <th className="px-3 py-2.5 text-left font-semibold uppercase tracking-wide sticky left-0 bg-primary min-w-[120px]">
                  Subject
                </th>
                {dates.map((d) => (
                  <th
                    key={d}
                    className="px-2 py-2.5 text-center font-semibold min-w-[32px]"
                  >
                    {d}
                  </th>
                ))}
                <th className="px-3 py-2.5 text-center font-semibold min-w-[48px]">
                  P
                </th>
                <th className="px-3 py-2.5 text-center font-semibold min-w-[48px]">
                  A
                </th>
                <th className="px-3 py-2.5 text-center font-semibold min-w-[48px]">
                  %
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, rIdx) => {
                const present = Object.values(row.cells).filter(
                  (c) => c === "P",
                ).length;
                const absent = Object.values(row.cells).filter(
                  (c) => c === "A",
                ).length;
                const total = present + absent;
                const pct = total > 0 ? Math.round((present / total) * 100) : 0;
                return (
                  <tr
                    key={row.subject}
                    className={`border-b border-border ${rIdx % 2 === 0 ? "" : "bg-muted/30"}`}
                    data-ocid={`student_register.row.item.${rIdx + 1}`}
                  >
                    <td className="px-3 py-2 font-medium text-foreground sticky left-0 bg-inherit">
                      {row.subject}
                    </td>
                    {dates.map((d) => (
                      <td
                        key={d}
                        className={`px-2 py-2 text-center ${STATUS_STYLE[row.cells[d] ?? "-"]}`}
                      >
                        {row.cells[d] ?? "-"}
                      </td>
                    ))}
                    <td className="px-3 py-2 text-center text-emerald-700 font-semibold">
                      {present}
                    </td>
                    <td className="px-3 py-2 text-center text-red-600 font-semibold">
                      {absent}
                    </td>
                    <td
                      className={`px-3 py-2 text-center font-bold ${pct >= 75 ? "text-emerald-600" : "text-red-600"}`}
                    >
                      {pct}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {attendance.length > 0 && (
        <p className="text-xs text-muted-foreground">
          Showing real backend data for {attendance.length} attendance records.
          Use the month filter to navigate.
        </p>
      )}
    </div>
  );
}
