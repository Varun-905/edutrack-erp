import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BarChart2,
  LayoutDashboard,
  Lightbulb,
  LogOut,
  Upload,
  User,
  UserCheck,
} from "lucide-react";

const facultyNavItems = [
  { label: "Dashboard", href: "/faculty", icon: LayoutDashboard },
  { label: "Mark Attendance", href: "/faculty/attendance", icon: UserCheck },
  { label: "Upload Marks", href: "/faculty/marks", icon: Upload },
  { label: "Analytics", href: "/faculty/analytics", icon: BarChart2 },
  { label: "AI Insights", href: "/faculty/ai-insights", icon: Lightbulb },
  { label: "Profile", href: "/faculty/profile", icon: User },
];

interface Props {
  onLogout: () => void;
  onClose?: () => void;
}

export function FacultySidebar({ onLogout, onClose }: Props) {
  const location = useLocation();

  return (
    <nav className="flex flex-col h-full" data-ocid="faculty.sidebar">
      <ul className="flex-1 py-2 space-y-0.5">
        {facultyNavItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/faculty"
              ? location.pathname === "/faculty"
              : location.pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={onClose}
                data-ocid={`faculty.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}`}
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
          data-ocid="faculty.logout_button"
          className="flex items-center gap-3 px-4 py-2.5 w-full rounded-md text-sm font-medium text-sidebar-foreground/70 hover:bg-red-500/20 hover:text-red-300 transition-smooth"
        >
          <LogOut size={16} className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
