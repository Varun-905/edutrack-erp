import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, Printer } from "lucide-react";
import { useFees } from "../../hooks/useApi";
import { FeeStatus } from "../../types";
import { formatCurrency, formatDate } from "../../utils/attendance";

const STATUS_STYLE: Record<FeeStatus, string> = {
  [FeeStatus.paid]: "status-badge-good",
  [FeeStatus.pending]: "status-badge-warning",
  [FeeStatus.overdue]: "status-badge-critical",
  [FeeStatus.partial]: "status-badge-warning",
};

const SAMPLE_FEES = [
  {
    id: 1n,
    description: "Tuition Fee – Semester 5",
    semester: 5n,
    totalAmount: 45000,
    paidAmount: 45000,
    dueAmount: 0,
    status: FeeStatus.paid,
    dueDate: BigInt(Date.parse("2024-07-15") * 1_000_000),
    academicYear: "2024-25",
    studentId: 1n,
    paymentDate: BigInt(Date.parse("2024-07-10") * 1_000_000),
  },
  {
    id: 2n,
    description: "Lab Fee – Semester 5",
    semester: 5n,
    totalAmount: 8500,
    paidAmount: 8500,
    dueAmount: 0,
    status: FeeStatus.paid,
    dueDate: BigInt(Date.parse("2024-07-15") * 1_000_000),
    academicYear: "2024-25",
    studentId: 1n,
    paymentDate: BigInt(Date.parse("2024-07-12") * 1_000_000),
  },
  {
    id: 3n,
    description: "Tuition Fee – Semester 6",
    semester: 6n,
    totalAmount: 45000,
    paidAmount: 26500,
    dueAmount: 18500,
    status: FeeStatus.partial,
    dueDate: BigInt(Date.parse("2025-01-15") * 1_000_000),
    academicYear: "2024-25",
    studentId: 1n,
  },
  {
    id: 4n,
    description: "Examination Fee – Semester 6",
    semester: 6n,
    totalAmount: 2500,
    paidAmount: 0,
    dueAmount: 2500,
    status: FeeStatus.pending,
    dueDate: BigInt(Date.parse("2025-02-01") * 1_000_000),
    academicYear: "2024-25",
    studentId: 1n,
  },
  {
    id: 5n,
    description: "Transport Fee – Semester 6",
    semester: 6n,
    totalAmount: 12000,
    paidAmount: 0,
    dueAmount: 12000,
    status: FeeStatus.overdue,
    dueDate: BigInt(Date.parse("2024-12-01") * 1_000_000),
    academicYear: "2024-25",
    studentId: 1n,
  },
];

export default function StudentFees() {
  const { data: fees = [], isLoading } = useFees();
  const displayFees = fees.length > 0 ? fees : SAMPLE_FEES;

  const totalAmount = displayFees.reduce((s, f) => s + f.totalAmount, 0);
  const totalPaid = displayFees.reduce((s, f) => s + f.paidAmount, 0);
  const totalDue = displayFees.reduce((s, f) => s + f.dueAmount, 0);

  return (
    <div className="p-6 space-y-6" data-ocid="student_fees.page">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold font-display text-foreground">
          Fee Details
        </h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            data-ocid="student_fees.print_button"
          >
            <Printer size={14} className="mr-1.5" /> Print
          </Button>
          <Button
            variant="outline"
            size="sm"
            data-ocid="student_fees.export_button"
          >
            <Download size={14} className="mr-1.5" /> Export
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        <div
          className="data-card text-center"
          data-ocid="student_fees.total.card"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Total Fees
          </p>
          <p className="text-2xl font-bold text-foreground mt-1">
            {formatCurrency(totalAmount)}
          </p>
        </div>
        <div
          className="data-card text-center"
          data-ocid="student_fees.paid.card"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Paid
          </p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">
            {formatCurrency(totalPaid)}
          </p>
        </div>
        <div
          className="data-card text-center"
          data-ocid="student_fees.due.card"
        >
          <p className="text-xs text-muted-foreground uppercase tracking-wide">
            Due
          </p>
          <p
            className={`text-2xl font-bold mt-1 ${totalDue > 0 ? "text-red-600" : "text-emerald-600"}`}
          >
            {formatCurrency(totalDue)}
          </p>
        </div>
      </div>

      {/* Fee table */}
      <div className="data-card">
        <h2 className="font-semibold text-foreground mb-4">Fee Records</h2>
        {isLoading ? (
          <div
            className="space-y-2"
            data-ocid="student_fees.table.loading_state"
          >
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <div className="bordered-table overflow-x-auto">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Description
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                    Semester
                  </th>
                  <th className="px-4 py-2.5 text-right text-xs uppercase">
                    Total
                  </th>
                  <th className="px-4 py-2.5 text-right text-xs uppercase">
                    Paid
                  </th>
                  <th className="px-4 py-2.5 text-right text-xs uppercase">
                    Due
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell">
                    Due Date
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {displayFees.map((fee, idx) => (
                  <tr
                    key={fee.id.toString()}
                    className="border-b border-border last:border-0"
                    data-ocid={`student_fees.item.${idx + 1}`}
                  >
                    <td className="px-4 py-3 font-medium text-foreground">
                      {fee.description}
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground hidden sm:table-cell">
                      Sem {fee.semester.toString()}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-foreground">
                      {formatCurrency(fee.totalAmount)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-emerald-600">
                      {formatCurrency(fee.paidAmount)}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-mono font-semibold ${fee.dueAmount > 0 ? "text-red-600" : "text-emerald-600"}`}
                    >
                      {formatCurrency(fee.dueAmount)}
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground text-xs hidden md:table-cell">
                      {formatDate(fee.dueDate)}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={STATUS_STYLE[fee.status]}>
                        {fee.status}
                      </span>
                    </td>
                  </tr>
                ))}
                {displayFees.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-8 text-center text-muted-foreground"
                      data-ocid="student_fees.empty_state"
                    >
                      No fee records found
                    </td>
                  </tr>
                )}
              </tbody>
              {displayFees.length > 0 && (
                <tfoot>
                  <tr className="bg-muted/40 font-semibold border-t-2 border-border">
                    <td className="px-4 py-3 text-foreground" colSpan={2}>
                      Total
                    </td>
                    <td className="px-4 py-3 text-right font-mono">
                      {formatCurrency(totalAmount)}
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-emerald-600">
                      {formatCurrency(totalPaid)}
                    </td>
                    <td
                      className={`px-4 py-3 text-right font-mono ${totalDue > 0 ? "text-red-600" : "text-emerald-600"}`}
                    >
                      {formatCurrency(totalDue)}
                    </td>
                    <td className="hidden md:table-cell" />
                    <td />
                  </tr>
                </tfoot>
              )}
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
