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
import { useListFaculty, useListSubjects } from "../../hooks/useApi";
import type { Subject } from "../../types";

interface SubjectForm {
  code: string;
  name: string;
  credits: string;
  semester: string;
  branch: string;
  facultyId: string;
}

const EMPTY_FORM: SubjectForm = {
  code: "",
  name: "",
  credits: "3",
  semester: "1",
  branch: "",
  facultyId: "",
};
const BRANCHES = ["CSE", "ECE", "EEE", "MECH", "CIVIL", "IT", "AIDS", "AIML"];

export default function AdminSubjects() {
  const { data: subjects = [], isLoading } = useListSubjects();
  const { data: faculty = [] } = useListFaculty();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Subject | null>(null);
  const [form, setForm] = useState<SubjectForm>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<Subject | null>(null);
  const [localOverrides, setLocalOverrides] = useState<
    Record<string, SubjectForm>
  >({});
  const [localDeleted, setLocalDeleted] = useState<Set<string>>(new Set());
  const [localAdded, setLocalAdded] = useState<SubjectForm[]>([]);

  const allSubjects = [
    ...subjects
      .filter((s) => !localDeleted.has(s.id.toString()))
      .map((s) => {
        const ov = localOverrides[s.id.toString()];
        return ov
          ? {
              ...s,
              credits: BigInt(ov.credits),
              semester: BigInt(ov.semester),
              code: ov.code,
              name: ov.name,
              branch: ov.branch,
            }
          : s;
      }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      facultyId: BigInt(f.facultyId || "0"),
      branch: f.branch,
      credits: BigInt(f.credits || "3"),
      semester: BigInt(f.semester || "1"),
      code: f.code,
      name: f.name,
    })),
  ];

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (s: Subject) => {
    setEditing(s);
    setForm({
      code: s.code,
      name: s.name,
      credits: s.credits.toString(),
      semester: s.semester.toString(),
      branch: s.branch,
      facultyId: s.facultyId.toString(),
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.code || !form.name) return;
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

  const getFacultyName = (id: bigint) =>
    faculty.find((f) => f.id === id)?.name ?? "—";

  return (
    <div className="p-6 space-y-6" data-ocid="admin.subjects.page">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Subjects
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage course subjects and curriculum
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="gap-2"
          data-ocid="admin.subjects.add_button"
        >
          <Plus size={15} />
          Add Subject
        </Button>
      </div>

      <div className="data-card">
        {isLoading ? (
          <div className="space-y-2">
            {["a", "b", "c", "d"].map((k) => (
              <Skeleton key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : (
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Code
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Name
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                    Credits
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell">
                    Semester
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell">
                    Branch
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase hidden lg:table-cell">
                    Faculty
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {allSubjects.map((s, idx) => (
                  <tr
                    key={s.id.toString()}
                    data-ocid={`admin.subject.item.${idx + 1}`}
                    className="border-b border-border last:border-0 hover:bg-primary/5 transition-smooth"
                  >
                    <td className="px-4 py-2.5 font-mono text-xs font-medium">
                      {s.code}
                    </td>
                    <td className="px-4 py-2.5 font-medium">{s.name}</td>
                    <td className="px-4 py-2.5 text-center hidden sm:table-cell">
                      {s.credits.toString()}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell">
                      Sem {s.semester.toString()}
                    </td>
                    <td className="px-4 py-2.5 text-center text-muted-foreground hidden md:table-cell">
                      {s.branch}
                    </td>
                    <td className="px-4 py-2.5 text-muted-foreground text-xs hidden lg:table-cell">
                      {getFacultyName(s.facultyId)}
                    </td>
                    <td className="px-4 py-2.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(s as Subject)}
                          className="p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth"
                          aria-label="Edit subject"
                          data-ocid={`admin.subject.edit_button.${idx + 1}`}
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(s as Subject)}
                          className="p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth"
                          aria-label="Delete subject"
                          data-ocid={`admin.subject.delete_button.${idx + 1}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {allSubjects.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="admin.subjects.empty_state"
                    >
                      No subjects found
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
        <DialogContent className="max-w-lg" data-ocid="admin.subjects.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Edit Subject" : "Add Subject"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="space-y-1.5">
              <Label htmlFor="subj-code">Subject Code *</Label>
              <Input
                id="subj-code"
                placeholder="e.g. CS301"
                value={form.code}
                onChange={(e) =>
                  setForm((f) => ({ ...f, code: e.target.value }))
                }
                data-ocid="admin.subjects.code_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="subj-name">Subject Name *</Label>
              <Input
                id="subj-name"
                placeholder="e.g. Data Structures"
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                data-ocid="admin.subjects.name_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="subj-credits">Credits</Label>
              <Input
                id="subj-credits"
                type="number"
                min={1}
                max={6}
                value={form.credits}
                onChange={(e) =>
                  setForm((f) => ({ ...f, credits: e.target.value }))
                }
                data-ocid="admin.subjects.credits_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="subj-sem">Semester</Label>
              <select
                id="subj-sem"
                value={form.semester}
                onChange={(e) =>
                  setForm((f) => ({ ...f, semester: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.subjects.semester_select"
              >
                {["1", "2", "3", "4", "5", "6", "7", "8"].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="subj-branch">Branch</Label>
              <select
                id="subj-branch"
                value={form.branch}
                onChange={(e) =>
                  setForm((f) => ({ ...f, branch: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.subjects.branch_select"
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
              <Label htmlFor="subj-faculty">Assigned Faculty</Label>
              <select
                id="subj-faculty"
                value={form.facultyId}
                onChange={(e) =>
                  setForm((f) => ({ ...f, facultyId: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.subjects.faculty_select"
              >
                <option value="">Unassigned</option>
                {faculty.map((f) => (
                  <option key={f.id.toString()} value={f.id.toString()}>
                    {f.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="admin.subjects.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!form.code || !form.name}
              data-ocid="admin.subjects.submit_button"
            >
              {editing ? "Save Changes" : "Add Subject"}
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
          data-ocid="admin.subjects.delete_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">Delete Subject?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Delete <strong>{deleteTarget?.name}</strong> ({deleteTarget?.code})?
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="admin.subjects.delete_cancel_button"
            >
              <X size={14} className="mr-1" />
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              data-ocid="admin.subjects.delete_confirm_button"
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
