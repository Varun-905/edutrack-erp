import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Calendar, Edit, Mail, Phone, User } from "lucide-react";
import { useStudentProfile } from "../../hooks/useApi";
import { formatDate } from "../../utils/attendance";

export default function StudentProfile() {
  const { data: profile, isLoading } = useStudentProfile();

  if (isLoading) {
    return (
      <div className="p-6 space-y-4" data-ocid="student_profile.loading_state">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  const name = profile?.name ?? "Rahul Sharma";
  const rollNo = profile?.rollNumber ?? "22B81A0501";
  const branch = profile?.branch ?? "Computer Science & Engineering";
  const year = profile?.academicYear ?? "2024-25";
  const email = profile?.email ?? "rahul.sharma@college.edu";
  const phone = profile?.phone ?? "+91 98765 43210";
  const enrollDate = profile?.enrollmentDate
    ? formatDate(profile.enrollmentDate)
    : "Aug 01, 2022";

  return (
    <div className="p-6 space-y-6" data-ocid="student_profile.page">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold font-display text-foreground">
          My Profile
        </h1>
        <Button
          variant="outline"
          size="sm"
          data-ocid="student_profile.edit_button"
        >
          <Edit size={14} className="mr-1.5" /> Edit Profile
        </Button>
      </div>

      {/* Profile card */}
      <div className="data-card">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-primary/10 border-4 border-primary/20 flex items-center justify-center shrink-0">
            <User size={40} className="text-primary" />
          </div>
          {/* Name & summary */}
          <div className="space-y-1">
            <h2 className="text-2xl font-bold font-display text-foreground">
              {name}
            </h2>
            <p className="text-muted-foreground">{branch}</p>
            <div className="flex flex-wrap gap-2 mt-2">
              <span className="status-badge-good">Active Student</span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-primary/10 text-primary text-xs font-semibold">
                {year}
              </span>
            </div>
          </div>
        </div>

        <div className="section-divider" />

        {/* Details grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { label: "Roll Number", value: rollNo, icon: User },
            { label: "Email Address", value: email, icon: Mail },
            { label: "Phone Number", value: phone, icon: Phone },
            { label: "Branch / Department", value: branch, icon: BookOpen },
            { label: "Academic Year", value: year, icon: Calendar },
            { label: "Enrollment Date", value: enrollDate, icon: Calendar },
          ].map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center gap-3 p-4 rounded-md bg-muted/30 border border-border"
            >
              <div className="w-9 h-9 rounded-md bg-primary/10 flex items-center justify-center shrink-0">
                <Icon size={15} className="text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  {label}
                </p>
                <p className="text-sm font-semibold text-foreground mt-0.5">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Academic info */}
      <div className="data-card">
        <h2 className="font-semibold text-foreground mb-4">
          Academic Performance Summary
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "CGPA", value: "8.40", color: "text-emerald-600" },
            { label: "Current Semester", value: "5", color: "text-blue-600" },
            { label: "Attendance", value: "83%", color: "text-amber-600" },
            { label: "Backlogs", value: "0", color: "text-emerald-600" },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="text-center p-4 rounded-md border border-border bg-background"
            >
              <p className={`text-3xl font-bold font-display ${color}`}>
                {value}
              </p>
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
