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
import { Textarea } from "@/components/ui/textarea";
import { Calendar, Edit2, MapPin, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { useEvents } from "../../hooks/useApi";
import type { EventRecord } from "../../types";
import { EventType } from "../../types";
import { formatDate } from "../../utils/attendance";

interface EventForm {
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  eventType: EventType;
  organizer: string;
  targetAudience: string;
}

const EMPTY_FORM: EventForm = {
  title: "",
  description: "",
  date: "",
  time: "09:00",
  location: "",
  eventType: EventType.academic,
  organizer: "",
  targetAudience: "All Students",
};

const EVENT_TYPE_STYLE: Record<EventType, string> = {
  [EventType.academic]: "bg-blue-100 text-blue-700",
  [EventType.cultural]: "bg-purple-100 text-purple-700",
  [EventType.sports]: "bg-orange-100 text-orange-700",
  [EventType.social]: "bg-teal-100 text-teal-700",
  [EventType.other]: "bg-muted text-muted-foreground",
};

const AUDIENCES = [
  "All Students",
  "CSE",
  "ECE",
  "EEE",
  "MECH",
  "CIVIL",
  "IT",
  "Faculty",
  "All",
];

export default function AdminEvents() {
  const { data: events = [], isLoading } = useEvents();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<EventRecord | null>(null);
  const [form, setForm] = useState<EventForm>(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<EventRecord | null>(null);
  const [localOverrides, setLocalOverrides] = useState<
    Record<string, EventForm>
  >({});
  const [localDeleted, setLocalDeleted] = useState<Set<string>>(new Set());
  const [localAdded, setLocalAdded] = useState<EventForm[]>([]);

  const tsFromForm = (d: string, t: string): bigint => {
    const dt = new Date(`${d}T${t}:00`);
    return BigInt(dt.getTime()) * BigInt(1_000_000);
  };

  const allEvents = [
    ...events
      .filter((e) => !localDeleted.has(e.id.toString()))
      .map((e) => {
        const ov = localOverrides[e.id.toString()];
        return ov
          ? {
              ...e,
              title: ov.title,
              description: ov.description,
              location: ov.location,
              eventType: ov.eventType,
              organizer: ov.organizer,
              targetAudience: ov.targetAudience,
              date: tsFromForm(ov.date, ov.time),
            }
          : e;
      }),
    ...localAdded.map((f, i) => ({
      id: BigInt(-(i + 1)),
      organizer: f.organizer,
      title: f.title,
      date: f.date
        ? tsFromForm(f.date, f.time)
        : BigInt(Date.now()) * BigInt(1_000_000),
      createdAt: BigInt(Date.now()) * BigInt(1_000_000),
      createdBy: { __principal__: "" } as unknown as EventRecord["createdBy"],
      description: f.description,
      targetAudience: f.targetAudience,
      location: f.location,
      eventType: f.eventType,
    })),
  ];

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (e: EventRecord) => {
    setEditing(e);
    const ms = Number(e.date / BigInt(1_000_000));
    const d = new Date(ms);
    setForm({
      title: e.title,
      description: e.description,
      date: d.toISOString().split("T")[0],
      time: d.toTimeString().slice(0, 5),
      location: e.location,
      eventType: e.eventType,
      organizer: e.organizer,
      targetAudience: e.targetAudience,
    });
    setModalOpen(true);
  };

  const handleSave = () => {
    if (!form.title) return;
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
    <div className="p-6 space-y-6" data-ocid="admin.events.page">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold font-display text-foreground">
            Events Management
          </h1>
          <p className="text-sm text-muted-foreground">
            Schedule and manage campus events
          </p>
        </div>
        <Button
          onClick={openAdd}
          className="gap-2"
          data-ocid="admin.events.add_button"
        >
          <Plus size={15} />
          Add Event
        </Button>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(Object.values(EventType) as EventType[]).map((t) => {
          const count = allEvents.filter((e) => e.eventType === t).length;
          return (
            <div key={t} className="data-card py-3">
              <p className="text-xs text-muted-foreground capitalize">
                {t} Events
              </p>
              <p className="text-xl font-bold font-display text-foreground mt-1">
                {count}
              </p>
            </div>
          );
        })}
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {["a", "b", "c"].map((k) => (
            <Skeleton key={k} className="h-16 w-full" />
          ))}
        </div>
      ) : (
        <div className="data-card">
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <thead>
                <tr className="bg-primary text-primary-foreground">
                  <th className="px-4 py-2.5 text-left text-xs uppercase">
                    Title
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden sm:table-cell">
                    Type
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Date
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase hidden md:table-cell">
                    Location
                  </th>
                  <th className="px-4 py-2.5 text-left text-xs uppercase hidden lg:table-cell">
                    Organizer
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase hidden md:table-cell">
                    Audience
                  </th>
                  <th className="px-4 py-2.5 text-center text-xs uppercase">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {allEvents.map((event, idx) => (
                  <tr
                    key={event.id.toString()}
                    data-ocid={`admin.event.item.${idx + 1}`}
                    className="border-b border-border last:border-0 hover:bg-primary/5 transition-smooth"
                  >
                    <td className="px-4 py-3">
                      <div className="font-medium">{event.title}</div>
                      {event.description && (
                        <div className="text-xs text-muted-foreground truncate max-w-[180px] mt-0.5">
                          {event.description}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center hidden sm:table-cell">
                      <span
                        className={`text-xs px-2 py-0.5 rounded font-medium capitalize ${EVENT_TYPE_STYLE[event.eventType]}`}
                      >
                        {event.eventType}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1 text-muted-foreground text-xs">
                        <Calendar size={11} />
                        {formatDate(event.date)}
                      </div>
                    </td>
                    <td className="px-4 py-3 hidden md:table-cell">
                      <div className="flex items-center gap-1 text-muted-foreground text-xs">
                        <MapPin size={11} />
                        {event.location}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground text-xs hidden lg:table-cell">
                      {event.organizer}
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground capitalize text-xs hidden md:table-cell">
                      {event.targetAudience}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEdit(event as EventRecord)}
                          className="p-1.5 rounded hover:bg-primary/10 text-primary transition-smooth"
                          aria-label="Edit event"
                          data-ocid={`admin.event.edit_button.${idx + 1}`}
                        >
                          <Edit2 size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(event as EventRecord)}
                          className="p-1.5 rounded hover:bg-destructive/10 text-destructive transition-smooth"
                          aria-label="Delete event"
                          data-ocid={`admin.event.delete_button.${idx + 1}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {allEvents.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-10 text-center text-muted-foreground"
                      data-ocid="admin.events.empty_state"
                    >
                      No events scheduled
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add/Edit Modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="max-w-lg" data-ocid="admin.events.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              {editing ? "Edit Event" : "Add New Event"}
            </DialogTitle>
          </DialogHeader>
          <div className="grid grid-cols-2 gap-4 py-2">
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="ev-title">Event Title *</Label>
              <Input
                id="ev-title"
                placeholder="e.g. Annual Tech Fest 2024"
                value={form.title}
                onChange={(e) =>
                  setForm((f) => ({ ...f, title: e.target.value }))
                }
                data-ocid="admin.events.title_input"
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="ev-desc">Description</Label>
              <Textarea
                id="ev-desc"
                rows={2}
                placeholder="Brief description of the event..."
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                data-ocid="admin.events.description_textarea"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ev-date">Date</Label>
              <Input
                id="ev-date"
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm((f) => ({ ...f, date: e.target.value }))
                }
                data-ocid="admin.events.date_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ev-time">Time</Label>
              <Input
                id="ev-time"
                type="time"
                value={form.time}
                onChange={(e) =>
                  setForm((f) => ({ ...f, time: e.target.value }))
                }
                data-ocid="admin.events.time_input"
              />
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="ev-loc">Location</Label>
              <Input
                id="ev-loc"
                placeholder="e.g. Main Auditorium, Ground Floor"
                value={form.location}
                onChange={(e) =>
                  setForm((f) => ({ ...f, location: e.target.value }))
                }
                data-ocid="admin.events.location_input"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ev-type">Event Type</Label>
              <select
                id="ev-type"
                value={form.eventType}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    eventType: e.target.value as EventType,
                  }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring capitalize"
                data-ocid="admin.events.type_select"
              >
                {(Object.values(EventType) as EventType[]).map((t) => (
                  <option key={t} value={t} className="capitalize">
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="ev-audience">Target Audience</Label>
              <select
                id="ev-audience"
                value={form.targetAudience}
                onChange={(e) =>
                  setForm((f) => ({ ...f, targetAudience: e.target.value }))
                }
                className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
                data-ocid="admin.events.audience_select"
              >
                {AUDIENCES.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-span-2 space-y-1.5">
              <Label htmlFor="ev-org">Organizer</Label>
              <Input
                id="ev-org"
                placeholder="e.g. HITAM Student Council"
                value={form.organizer}
                onChange={(e) =>
                  setForm((f) => ({ ...f, organizer: e.target.value }))
                }
                data-ocid="admin.events.organizer_input"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setModalOpen(false)}
              data-ocid="admin.events.cancel_button"
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              disabled={!form.title}
              data-ocid="admin.events.submit_button"
            >
              {editing ? "Save Changes" : "Add Event"}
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
          data-ocid="admin.events.delete_dialog"
        >
          <DialogHeader>
            <DialogTitle className="font-display">Delete Event?</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground">
            Remove <strong>{deleteTarget?.title}</strong> from the schedule?
          </p>
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="admin.events.delete_cancel_button"
            >
              <X size={14} className="mr-1" />
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={handleDelete}
              data-ocid="admin.events.delete_confirm_button"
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
