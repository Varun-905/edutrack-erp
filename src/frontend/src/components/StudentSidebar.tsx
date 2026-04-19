import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  CalendarRange,
  ClipboardList,
  CreditCard,
  LogOut,
  MessageSquare,
  User,
  UserCheck,
} from "lucide-react";

const studentNavItems = [
  { label: "Dashboard", href: "/student", icon: BookOpen },
  { label: "Academic Calendar", href: "/student/calendar", icon: CalendarDays },
  {
    label: "Academic Register",
    href: "/student/register",
    icon: ClipboardList,
  },
  { label: "Assignments", href: "/student/assignments", icon: BookOpen },
  { label: "Attendance", href: "/student/attendance", icon: UserCheck },
  { label: "Backlogs", href: "/student/backlogs", icon: AlertTriangle },
  { label: "Fee Details", href: "/student/fees", icon: CreditCard },
  { label: "Feedback", href: "/student/feedback", icon: MessageSquare },
  { label: "Profile", href: "/student/profile", icon: User },
  { label: "Events", href: "/student/events", icon: CalendarRange },
];

interface Props {
  onLogout: () => void;
  onClose?: () => void;
}

export function StudentSidebar({ onLogout, onClose }: Props) {
  const location = useLocation();

  return (
    <nav className="flex flex-col h-full" data-ocid="student.sidebar">
      <ul className="flex-1 py-2 space-y-0.5">
        {studentNavItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/student"
              ? location.pathname === "/student"
              : location.pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={onClose}
                data-ocid={`student.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}`}
                className={cn(
                  "flex items-center gap-3 px-4 py-2.5 mx-2 rounded-md text-sm font-medium transition-smooth",
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-sidebar-foreground/80 hover:bg-sidebar-border/40 hover:text-sidebar-foreground",
                )}
              >
                <Icon size={16} className="shrink-0" />
                <span className="truncate">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="p-2 border-t border-sidebar-border">
        <button
          type="button"
          onClick={onLogout}
          data-ocid="student.logout_button"
          className="flex items-center gap-3 px-4 py-2.5 w-full rounded-md text-sm font-medium text-sidebar-foreground/70 hover:bg-red-500/20 hover:text-red-300 transition-smooth"
        >
          <LogOut size={16} className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
