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
import { Edit2, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useListClasses } from "../../hooks/useApi";
import type { Class } from "../../types";

interface ClassForm {
  name: string;
  year: string;
  semester: string;
  branch: string;
}

const EMPTY_FORM: ClassForm = {
  name: "",
  year: "1",
  semester: "1",
  branch: "",
};
const BRANCHES = ["CSE", "ECE", "EEE", "MECH", "CIVIL", "IT", "AIDS", "AIML"];

export default function AdminClasses() {
  const { data: classes = [], isLoading } = useListClasses();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Class | null>(null);
  const [form, setForm] = useState<ClassForm>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Class | null>(null);
  const [localOverrides, setLocalOverrides] = useState<
    Record<string, ClassForm>
  >({});
  const [localDeleted, setLocalDeleted] = useState<Set<string>>(new Set());
  const [localAdded, setLocalAdded] = useState<ClassForm[]>([]);

  const allClasses = [
    ...classes
      .filter((c) => !localDeleted.has(c.id.toString()))
      .map((c) => {
        const ov = localOverrides[c.id.toString()];
        return ov
          ? {
              ...c,
              name: ov.name,
              year: BigInt(ov.year),
              semester: BigInt(ov.semester),
              branch: ov.branch,
            }
          : c;
      }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      branch: f.branch,
      semester: BigInt(f.semester),
      name: f.name,
      year: BigInt(f.year),
      subjectIds: [] as bigint[],
      assignedFacultyIds: [] as bigint[],
      enrolledStudentIds: [] as bigint[],
    })),
  ];

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (c: Class) => {
    setEditing(c);
    setForm({
      name: c.name,
      year: c.year.toString(),
      semester: c.semester.toString(),
      branch: c.branch,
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
    <div className="p-6 space-y-6" data-ocid="admin.classes.page">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Classes
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage class sections and academic groups
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="gap-2"
          data-ocid="admin.classes.add_button"
        >
          <Plus size={15} />
          Add Class
        </Button>
      </div>

      <div className="data-card">
        {isLoading ? (
          <div className="space-y-2">
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Class Name
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                    Year
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell">
                    Semester
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                    Branch
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Students
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden lg:table-cell">
                    Faculty
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden lg:table-cell">
                    Subjects
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {allClasses.map((c, idx) => (
                  <tr
                    key={c.id.toString()}
                    data-ocid={`admin.class.item.${idx + 1}`}
                    className="border-b border-border last:border-0 hover:bg-primary/5 transition-smooth"
                  >
                    <td className="px-4 py-2.5 font-medium">{c.name}</td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground hidden sm:table-cell">
                      {c.year.toString()}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell">
                      Sem {c.semester.toString()}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground hidden sm:table-cell">
                      {c.branch}
                    </td>
                    <td className="px-4 py-2.5 text-center font-semibold text-foreground">
                      {c.enrolledStudentIds.length}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground hidden lg:table-cell">
                      {c.assignedFacultyIds.length}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground hidden lg:table-cell">
                      {c.subjectIds.length}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(c as Class)}
                          className="p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth"
                          aria-label="Edit class"
                          data-ocid={`admin.class.edit_button.${idx + 1}`}
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(c as Class)}
                          className="p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth"
                          aria-label="Delete class"
                          data-ocid={`admin.class.delete_button.${idx + 1}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {allClasses.length === 0 && (
                  <tr>
                    <td
                      colSpan={8}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="admin.classes.empty_state"
                    >
                      No classes configured
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-md" data-ocid="admin.classes.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Edit Class" : "Add Class"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="cls-name">Class Name *</Label>
              <Input
                id="cls-name"
                placeholder="e.g. CSE-A, 3rd Year A"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="admin.classes.name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cls-year">Academic Year</Label>
              <select
                id="cls-year"
                value={form.year}
                onChange={(e) =>
                  setForm((f) => ({ ...f, year: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.classes.year_select"
              >
                {["1", "2", "3", "4"].map((y) => (
                  <option key={y} value={y}>
                    Year {y}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="cls-sem">Semester</Label>
              <select
                id="cls-sem"
                value={form.semester}
                onChange={(e) =>
                  setForm((f) => ({ ...f, semester: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.classes.semester_select"
              >
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="cls-branch">Branch</Label>
              <select
                id="cls-branch"
                value={form.branch}
                onChange={(e) =>
                  setForm((f) => ({ ...f, branch: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.classes.branch_select"
              >
                <option value="">Select branch</option>
                {BRANCHES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="admin.classes.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!form.name}
              data-ocid="admin.classes.submit_button"
            >
              {editing ? "Save Changes" : "Add Class"}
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
          data-ocid="admin.classes.delete_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">Delete Class?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Delete class <strong>{deleteTarget?.name}</strong>? All associated
            data will be removed.
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="admin.classes.delete_cancel_button"
            >
              <X size={14} className="mr-1" />
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              data-ocid="admin.classes.delete_confirm_button"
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
