import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Edit2, Plus, Search, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useListStudents } from "../../hooks/useApi";
import type { Student } from "../../types";

interface StudentForm {
  rollNumber: string;
  name: string;
  email: string;
  phone: string;
  branch: string;
  academicYear: string;
}

const EMPTY_FORM: StudentForm = {
  rollNumber: "",
  name: "",
  email: "",
  phone: "",
  branch: "",
  academicYear: "",
};

const BRANCHES = ["CSE", "ECE", "EEE", "MECH", "CIVIL", "IT", "AIDS", "AIML"];
const YEARS = ["1st Year", "2nd Year", "3rd Year", "4th Year"];
const PAGE_SIZE = 8;

export default function AdminStudents() {
  const { data: students = [], isLoading } = useListStudents();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Student | null>(null);
  const [form, setForm] = useState<StudentForm>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Student | null>(null);
  const [localOverrides, setLocalOverrides] = useState<
    Record<string, StudentForm>
  >({});
  const [localDeleted, setLocalDeleted] = useState<Set<string>>(new Set());
  const [localAdded, setLocalAdded] = useState<StudentForm[]>([]);

  const filtered = [
    ...students
      .filter((s) => !localDeleted.has(s.id.toString()))
      .map((s) => {
        const ov = localOverrides[s.id.toString()];
        return ov ? { ...s, ...ov } : s;
      }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      branch: f.branch,
      name: f.name,
      photoUrl: "",
      classId: BigInt(0),
      email: f.email,
      academicYear: f.academicYear,
      rollNumber: f.rollNumber,
      enrollmentDate: BigInt(0),
      phone: f.phone,
      principalId: { __principal__: "" } as unknown as Student["principalId"],
    })),
  ].filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.rollNumber.toLowerCase().includes(q) ||
      s.branch.toLowerCase().includes(q) ||
      s.email.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (s: Student & Partial<StudentForm>) => {
    setEditing(s as Student);
    setForm({
      rollNumber: s.rollNumber,
      name: s.name,
      email: s.email,
      phone: s.phone,
      branch: s.branch,
      academicYear: s.academicYear,
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name || !form.rollNumber) return;
    if (editing && editing.id >= BigInt(0)) {
      setLocalOverrides((prev) => ({ ...prev, [editing.id.toString()]: form }));
    } else if (editing) {
      // local-only row
      const idx = -Number(editing.id) - 1;
      setLocalAdded((prev) => {
        const next = [...prev];
        next[idx] = form;
        return next;
      });
    } else {
      setLocalAdded((prev) => [...prev, form]);
    }
    setModalOpen(false);
    setPage(1);
  };

  const handleDelete = () => {
    if (!deleteTarget) return;
    if (deleteTarget.id >= BigInt(0)) {
      setLocalDeleted((prev) => new Set(prev).add(deleteTarget.id.toString()));
    } else {
      const idx = -Number(deleteTarget.id) - 1;
      setLocalAdded((prev) => prev.filter((_, i) => i !== idx));
    }
    setDeleteTarget(null);
  };

  return (
    <div className="p-6 space-y-6" data-ocid="admin.students.page">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Students
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage enrolled students
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search students..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 bg-card"
              data-ocid="admin.students.search_input"
            />
          </div>
          <Button
            onClick={openAdd}
            className="gap-2"
            data-ocid="admin.students.add_button"
          >
            <Plus size={15} />
            Add Student
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="data-card">
        {isLoading ? (
          <div className="space-y-2">
            {["a", "b", "c", "d", "e"].map((k) => (
              <Skeleton key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <>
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
                    <th className="px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell">
                      Email
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                      Branch
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs uppercase hidden lg:table-cell">
                      Year
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((s, idx) => (
                    <tr
                      key={s.id.toString()}
                      data-ocid={`admin.student.item.${(page - 1) * PAGE_SIZE + idx + 1}`}
                      className="border-b border-border last:border-0 hover:bg-primary/5 transition-smooth"
                    >
                      <td className="px-4 py-2.5 font-mono text-xs">
                        {s.rollNumber}
                      </td>
                      <td className="px-4 py-2.5 font-medium">{s.name}</td>
                      <td className="px-4 py-2.5 text-muted-foreground text-xs hidden md:table-cell">
                        {s.email}
                      </td>
                      <td className="px-4 py-2.5 text-center hidden sm:table-cell">
                        <Badge variant="outline" className="text-xs">
                          {s.branch}
                        </Badge>
                      </td>
                      <td className="px-4 py-2.5 text-center text-muted-foreground hidden lg:table-cell">
                        {s.academicYear}
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(s)}
                            className="p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth"
                            aria-label="Edit student"
                            data-ocid={`admin.student.edit_button.${(page - 1) * PAGE_SIZE + idx + 1}`}
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(s)}
                            className="p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth"
                            aria-label="Delete student"
                            data-ocid={`admin.student.delete_button.${(page - 1) * PAGE_SIZE + idx + 1}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filtered.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-10 text-center text-muted-foreground"
                        data-ocid="admin.students.empty_state"
                      >
                        No students found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Showing{" "}
                  {Math.min((page - 1) * PAGE_SIZE + 1, filtered.length)}–
                  {Math.min(page * PAGE_SIZE, filtered.length)} of{" "}
                  {filtered.length} students
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page === 1}
                    data-ocid="admin.students.pagination_prev"
                  >
                    Previous
                  </Button>
                  <span className="text-xs text-muted-foreground px-2">
                    {page} / {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page === totalPages}
                    data-ocid="admin.students.pagination_next"
                  >
                    Next
                  </Button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg" data-ocid="admin.students.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Edit Student" : "Add New Student"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="s-roll">Roll Number *</Label>
              <Input
                id="s-roll"
                placeholder="e.g. 21A91A0501"
                value={form.rollNumber}
                onChange={(e) =>
                  setForm((f) => ({ ...f, rollNumber: e.target.value }))
                }
                data-ocid="admin.students.roll_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="s-name">Full Name *</Label>
              <Input
                id="s-name"
                placeholder="Student name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="admin.students.name_input"
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="s-email">Email</Label>
              <Input
                id="s-email"
                type="email"
                placeholder="student@hitam.org"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                data-ocid="admin.students.email_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="s-phone">Phone</Label>
              <Input
                id="s-phone"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                data-ocid="admin.students.phone_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="s-branch">Branch</Label>
              <select
                id="s-branch"
                value={form.branch}
                onChange={(e) =>
                  setForm((f) => ({ ...f, branch: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.students.branch_select"
              >
                <option value="">Select branch</option>
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="s-year">Academic Year</Label>
              <select
                id="s-year"
                value={form.academicYear}
                onChange={(e) =>
                  setForm((f) => ({ ...f, academicYear: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.students.year_select"
              >
                <option value="">Select year</option>
                {YEARS.map((y) => (
                  <option key={y} value={y}>
                    {y}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="admin.students.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!form.name || !form.rollNumber}
              data-ocid="admin.students.submit_button"
            >
              {editing ? "Save Changes" : "Add Student"}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <DialogContent
          className="max-w-sm"
          data-ocid="admin.students.delete_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">Delete Student?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Are you sure you want to remove{" "}
            <strong>{deleteTarget?.name}</strong>? This action cannot be undone.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="admin.students.delete_cancel_button"
            >
              <X size={14} className="mr-1" />
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              data-ocid="admin.students.delete_confirm_button"
            >
              <Trash2 size={14} className="mr-1" />
              Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
