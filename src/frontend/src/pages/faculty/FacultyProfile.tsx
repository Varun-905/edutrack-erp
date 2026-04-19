import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  Briefcase,
  Building2,
  CalendarDays,
  Mail,
  Phone,
  User,
} from "lucide-react";
import { useFacultyProfile, useMySubjects } from "../../hooks/useApi";
import { formatDate } from "../../utils/attendance";

export default function FacultyProfile() {
  const { data: profile, isLoading } = useFacultyProfile();
  const { data: subjects = [], isLoading: subjectsLoading } = useMySubjects();

  const display = profile ?? {
    id: BigInt(1),
    name: "Dr. Kavitha Reddy",
    designation: "Associate Professor",
    department: "Computer Science & Engineering",
    email: "kavitha.reddy@college.edu",
    phone: "+91 98765 43210",
    subjectExpertise: ["Data Structures", "Algorithms", "Machine Learning"],
    assignedClassIds: [BigInt(1), BigInt(2)] as bigint[],
    joinDate: BigInt(1609459200000000000),
    principalId: undefined as never,
  };

  const infoRows = [
    { icon: User, label: "Full Name", value: display.name },
    { icon: Briefcase, label: "Designation", value: display.designation },
    { icon: Building2, label: "Department", value: display.department },
    { icon: Mail, label: "Email", value: display.email },
    { icon: Phone, label: "Phone", value: display.phone },
    {
      icon: CalendarDays,
      label: "Joined",
      value: display.joinDate ? formatDate(display.joinDate) : "—",
    },
    {
      icon: BookOpen,
      label: "Assigned Classes",
      value: `${display.assignedClassIds.length} class${display.assignedClassIds.length !== 1 ? "es" : ""}`,
    },
  ];

  return (
    <div className="p-6 space-y-6" data-ocid="faculty.profile.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          My Profile
        </h1>
        <p className="text-muted-foreground text-sm mt-0.5">
          Your faculty details and subject assignments
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile avatar card */}
        <div
          className="data-card flex flex-col items-center text-center"
          data-ocid="faculty.profile.card"
        >
          <div className="w-24 h-24 rounded-full bg-primary/10 border-4 border-primary/20 flex items-center justify-center mb-4">
            <User size={36} className="text-primary" />
          </div>
          {isLoading ? (
            <>
              <Skeleton className="h-6 w-40 mb-2" />
              <Skeleton className="h-4 w-32 mb-1" />
              <Skeleton className="h-4 w-28" />
            </>
          ) : (
            <>
              <h2 className="text-xl font-bold font-display text-foreground">
                {display.name}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {display.designation}
              </p>
              <p className="text-sm text-primary font-medium mt-0.5">
                {display.department}
              </p>
            </>
          )}
          <div className="mt-4 border-t border-border w-full pt-4 text-left">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
              Expertise
            </p>
            {display.subjectExpertise.map((exp) => (
              <Badge
                key={exp}
                variant="outline"
                className="mr-1.5 mb-1 text-xs"
              >
                {exp}
              </Badge>
            ))}
          </div>
        </div>

        {/* Info table */}
        <div
          className="data-card lg:col-span-2"
          data-ocid="faculty.profile.details.card"
        >
          <h2 className="font-semibold font-display text-foreground mb-4">
            Faculty Information
          </h2>
          <div className="bordered-table">
            <table className="striped-table w-full text-sm">
              <tbody>
                {infoRows.map(({ icon: Icon, label, value }, idx) => (
                  <tr
                    key={label}
                    className="border-b border-border last:border-0"
                    data-ocid={`faculty.profile.field.${idx + 1}`}
                  >
                    <td className="px-4 py-3 w-1/3">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Icon size={14} className="shrink-0" />
                        <span className="text-xs font-semibold uppercase tracking-wide">
                          {label}
                        </span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {isLoading ? <Skeleton className="h-4 w-32" /> : value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Subjects assigned */}
      <div className="data-card" data-ocid="faculty.profile.subjects.card">
        <h2 className="font-semibold font-display text-foreground mb-4">
          Assigned Subjects
        </h2>
        {subjectsLoading ? (
          <div className="space-y-2">
            {["a", "b", "c"].map((k) => (
              <Skeleton key={k} className="h-10 w-full" />
            ))}
          </div>
        ) : subjects.length === 0 ? (
          <p
            className="text-muted-foreground text-sm"
            data-ocid="faculty.profile.subjects.empty_state"
          >
            No subjects assigned yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {subjects.map((s, idx) => (
              <div
                key={s.id.toString()}
                className="p-3 rounded-md border border-border bg-muted/30 hover:bg-muted/60 transition-smooth"
                data-ocid={`faculty.profile.subject.item.${idx + 1}`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-mono text-xs font-bold text-primary">
                    {s.code}
                  </span>
                  <Badge variant="outline" className="text-[10px] ml-auto">
                    {s.credits.toString()} Credits
                  </Badge>
                </div>
                <p className="text-sm font-semibold text-foreground truncate">
                  {s.name}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Sem {s.semester.toString()} · {s.branch}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
