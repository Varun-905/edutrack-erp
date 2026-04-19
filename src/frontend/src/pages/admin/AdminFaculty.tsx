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
import { useListFaculty } from "../../hooks/useApi";
import type { Faculty } from "../../types";

interface FacultyForm {
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  subjectExpertise: string;
}

const EMPTY_FORM: FacultyForm = {
  name: "",
  email: "",
  phone: "",
  department: "",
  designation: "",
  subjectExpertise: "",
};

const DEPARTMENTS = [
  "CSE",
  "ECE",
  "EEE",
  "MECH",
  "CIVIL",
  "IT",
  "Mathematics",
  "Physics",
  "English",
];
const DESIGNATIONS = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "Senior Lecturer",
  "Lecturer",
];
const PAGE_SIZE = 8;

export default function AdminFaculty() {
  const { data: faculty = [], isLoading } = useListFaculty();
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Faculty | null>(null);
  const [form, setForm] = useState<FacultyForm>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Faculty | null>(null);
  const [localOverrides, setLocalOverrides] = useState<
    Record<string, FacultyForm>
  >({});
  const [localDeleted, setLocalDeleted] = useState<Set<string>>(new Set());
  const [localAdded, setLocalAdded] = useState<FacultyForm[]>([]);

  const allFaculty = [
    ...faculty
      .filter((f) => !localDeleted.has(f.id.toString()))
      .map((f) => {
        const ov = localOverrides[f.id.toString()];
        return ov
          ? {
              ...f,
              ...ov,
              subjectExpertise: ov.subjectExpertise
                .split(",")
                .map((s) => s.trim())
                .filter(Boolean),
            }
          : f;
      }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      name: f.name,
      email: f.email,
      phone: f.phone,
      department: f.department,
      designation: f.designation,
      subjectExpertise: f.subjectExpertise
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
      joinDate: BigInt(0),
      assignedClassIds: [] as bigint[],
      principalId: { __principal__: "" } as unknown as Faculty["principalId"],
    })),
  ].filter((f) => {
    const q = search.toLowerCase();
    return (
      f.name.toLowerCase().includes(q) ||
      f.department.toLowerCase().includes(q) ||
      f.email.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.max(1, Math.ceil(allFaculty.length / PAGE_SIZE));
  const paginated = allFaculty.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (f: Faculty) => {
    setEditing(f);
    setForm({
      name: f.name,
      email: f.email,
      phone: f.phone,
      department: f.department,
      designation: f.designation,
      subjectExpertise: f.subjectExpertise.join(", "),
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.name) return;
    if (editing && editing.id >= BigInt(0)) {
      setLocalOverrides((prev) => ({ ...prev, [editing.id.toString()]: form }));
    } else if (editing) {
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
    <div className="p-6 space-y-6" data-ocid="admin.faculty.page">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Faculty
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage faculty members
          </p>
        </div>
        <div className="flex items-center gap-3 flex-wrap">
          <div className="relative w-full sm:w-64">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search faculty..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="pl-9 bg-card"
              data-ocid="admin.faculty.search_input"
            />
          </div>
          <Button
            onClick={openAdd}
            className="gap-2"
            data-ocid="admin.faculty.add_button"
          >
            <Plus size={15} />
            Add Faculty
          </Button>
        </div>
      </div>

      {/* Table */}
      <div className="data-card">
        {isLoading ? (
          <div className="space-y-2">
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <>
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
                    <th className="px-4 py-2.5 text-left text-xs uppercase hidden lg:table-cell">
                      Email
                    </th>
                    <th className="px-4 py-2.5 text-left text-xs uppercase hidden xl:table-cell">
                      Subjects
                    </th>
                    <th className="px-4 py-2.5 text-center text-xs uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((f, idx) => (
                    <tr
                      key={f.id.toString()}
                      data-ocid={`admin.faculty.item.${(page - 1) * PAGE_SIZE + idx + 1}`}
                      className="border-b border-border last:border-0 hover:bg-primary/5 transition-smooth"
                    >
                      <td className="px-4 py-2.5 font-medium">{f.name}</td>
                      <td className="px-4 py-2.5 text-muted-foreground hidden sm:table-cell">
                        {f.designation}
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground hidden md:table-cell">
                        {f.department}
                      </td>
                      <td className="px-4 py-2.5 text-muted-foreground text-xs hidden lg:table-cell">
                        {f.email}
                      </td>
                      <td className="px-4 py-2.5 hidden xl:table-cell">
                        <div className="flex flex-wrap gap-1">
                          {f.subjectExpertise.slice(0, 2).map((s) => (
                            <Badge
                              key={s}
                              variant="outline"
                              className="text-[10px]"
                            >
                              {s}
                            </Badge>
                          ))}
                          {f.subjectExpertise.length > 2 && (
                            <Badge variant="secondary" className="text-[10px]">
                              +{f.subjectExpertise.length - 2}
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-2.5 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEdit(f as Faculty)}
                            className="p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth"
                            aria-label="Edit faculty"
                            data-ocid={`admin.faculty.edit_button.${(page - 1) * PAGE_SIZE + idx + 1}`}
                          >
                            <Edit2 size={13} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(f as Faculty)}
                            className="p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth"
                            aria-label="Delete faculty"
                            data-ocid={`admin.faculty.delete_button.${(page - 1) * PAGE_SIZE + idx + 1}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {allFaculty.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-10 text-center text-muted-foreground"
                        data-ocid="admin.faculty.empty_state"
                      >
                        No faculty found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            {totalPages > 1 && (
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  Showing{" "}
                  {Math.min((page - 1) * PAGE_SIZE + 1, allFaculty.length)}–
                  {Math.min(page * PAGE_SIZE, allFaculty.length)} of{" "}
                  {allFaculty.length}
                </p>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page === 1}
                    data-ocid="admin.faculty.pagination_prev"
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
                    data-ocid="admin.faculty.pagination_next"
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
        <DialogContent className="max-w-lg" data-ocid="admin.faculty.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Edit Faculty" : "Add Faculty Member"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="f-name">Full Name *</Label>
              <Input
                id="f-name"
                placeholder="Dr. Faculty Name"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="admin.faculty.name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-email">Email</Label>
              <Input
                id="f-email"
                type="email"
                placeholder="faculty@hitam.org"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                data-ocid="admin.faculty.email_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-phone">Phone</Label>
              <Input
                id="f-phone"
                placeholder="+91 XXXXX XXXXX"
                value={form.phone}
                onChange={(e) =>
                  setForm((f) => ({ ...f, phone: e.target.value }))
                }
                data-ocid="admin.faculty.phone_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-dept">Department</Label>
              <select
                id="f-dept"
                value={form.department}
                onChange={(e) =>
                  setForm((f) => ({ ...f, department: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.faculty.department_select"
              >
                <option value="">Select department</option>
                {DEPARTMENTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="f-desig">Designation</Label>
              <select
                id="f-desig"
                value={form.designation}
                onChange={(e) =>
                  setForm((f) => ({ ...f, designation: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.faculty.designation_select"
              >
                <option value="">Select designation</option>
                {DESIGNATIONS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="f-subj">
                Subject Expertise (comma-separated)
              </Label>
              <Input
                id="f-subj"
                placeholder="Data Structures, Algorithms, DBMS"
                value={form.subjectExpertise}
                onChange={(e) =>
                  setForm((f) => ({ ...f, subjectExpertise: e.target.value }))
                }
                data-ocid="admin.faculty.subjects_input"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="admin.faculty.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!form.name}
              data-ocid="admin.faculty.submit_button"
            >
              {editing ? "Save Changes" : "Add Faculty"}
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
          data-ocid="admin.faculty.delete_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">
              Remove Faculty Member?
            </DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Remove <strong>{deleteTarget?.name}</strong> from the system?
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="admin.faculty.delete_cancel_button"
            >
              <X size={14} className="mr-1" />
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              data-ocid="admin.faculty.delete_confirm_button"
            >
              <Trash2 size={14} className="mr-1" />
              Remove
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
