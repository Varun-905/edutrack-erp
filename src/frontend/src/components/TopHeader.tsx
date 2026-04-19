import { Badge } from "@/components/ui/badge";
import { Bell, ChevronDown, Menu } from "lucide-react";
import { UserRole } from "../types";
import type { UserProfile } from "../types";

interface Props {
  profile: UserProfile | null;
  onMenuToggle: () => void;
}

const roleLabels: Record<UserRole, string> = {
  [UserRole.student]: "Student",
  [UserRole.faculty]: "Faculty",
  [UserRole.admin]: "Admin",
};

const roleBadgeClass: Record<UserRole, string> = {
  [UserRole.student]: "bg-emerald-100 text-emerald-700 border-emerald-200",
  [UserRole.faculty]: "bg-blue-100 text-blue-700 border-blue-200",
  [UserRole.admin]: "bg-purple-100 text-purple-700 border-purple-200",
};

export function TopHeader({ profile, onMenuToggle }: Props) {
  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "??";

  return (
    <header
      className="h-14 bg-card border-b border-border flex items-center justify-between px-4 shrink-0 shadow-sm z-10"
      data-ocid="top.header"
    >
      {/* Left: hamburger + institution name */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuToggle}
          data-ocid="header.menu_toggle"
          className="p-1.5 rounded-md text-muted-foreground hover:bg-muted transition-smooth md:hidden"
          aria-label="Toggle menu"
        >
          <Menu size={20} />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center shrink-0">
            <span className="text-primary-foreground text-xs font-bold font-display">
              ERP
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-foreground font-display leading-tight">
              HITAM College
            </p>
            <p className="text-xs text-muted-foreground leading-tight">
              Academic Management System
            </p>
          </div>
        </div>
      </div>

      {/* Right: notifications + user */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          data-ocid="header.notifications_button"
          className="relative p-1.5 rounded-md text-muted-foreground hover:bg-muted transition-smooth"
          aria-label="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-500 rounded-full" />
        </button>

        <div className="flex items-center gap-2" data-ocid="header.user_menu">
          <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center">
            <span className="text-xs font-semibold text-primary">
              {initials}
            </span>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-foreground leading-tight truncate max-w-[120px]">
              {profile?.name ?? "Loading..."}
            </p>
            {profile?.role && (
              <Badge
                variant="outline"
                className={`text-[10px] px-1.5 py-0 h-4 ${roleBadgeClass[profile.role]}`}
              >
                {roleLabels[profile.role]}
              </Badge>
            )}
          </div>
          <ChevronDown
            size={14}
            className="text-muted-foreground hidden sm:block"
          />
        </div>
      </div>
    </header>
  );
}
