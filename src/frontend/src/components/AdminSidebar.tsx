import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import {
  BookOpen,
  CalendarDays,
  FileBarChart,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  School,
  Settings,
  Users,
} from "lucide-react";

const adminNavItems = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Students", href: "/admin/students", icon: GraduationCap },
  { label: "Faculty", href: "/admin/faculty", icon: Users },
  { label: "Subjects", href: "/admin/subjects", icon: BookOpen },
  { label: "Classes", href: "/admin/classes", icon: School },
  { label: "Reports", href: "/admin/reports", icon: FileBarChart },
  { label: "Events", href: "/admin/events", icon: CalendarDays },
  { label: "Settings", href: "/admin/settings", icon: Settings },
];

interface Props {
  onLogout: () => void;
  onClose?: () => void;
}

export function AdminSidebar({ onLogout, onClose }: Props) {
  const location = useLocation();

  return (
    <nav className="flex flex-col h-full" data-ocid="admin.sidebar">
      <ul className="flex-1 py-2 space-y-0.5">
        {adminNavItems.map((item) => {
          const Icon = item.icon;
          const isActive =
            item.href === "/admin"
              ? location.pathname === "/admin"
              : location.pathname.startsWith(item.href);
          return (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={onClose}
                data-ocid={`admin.nav.${item.label.toLowerCase().replace(/\s+/g, "_")}`}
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
          data-ocid="admin.logout_button"
          className="flex items-center gap-3 px-4 py-2.5 w-full rounded-md text-sm font-medium text-sidebar-foreground/70 hover:bg-red-500/20 hover:text-red-300 transition-smooth"
        >
          <LogOut size={16} className="shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </nav>
  );
}
