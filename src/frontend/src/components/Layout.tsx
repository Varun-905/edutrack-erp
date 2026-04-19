import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { Outlet, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createActor } from "../backend";
import { useAuth } from "../hooks/useAuth";
import { UserRole } from "../types";
import { AdminSidebar } from "./AdminSidebar";
import { FacultySidebar } from "./FacultySidebar";
import { StudentSidebar } from "./StudentSidebar";
import { TopHeader } from "./TopHeader";

const SIDEBAR_WIDTH = 240;

export function Layout() {
  const { profile, logout, isLoading, role } = useAuth();
  const { actor, isFetching } = useActor(createActor);
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [seeded, setSeeded] = useState(false);

  // Seed demo data once actor is ready
  useEffect(() => {
    if (actor && !isFetching && !seeded) {
      setSeeded(true);
      // Fire and forget – ignore errors if already seeded
      (actor as { seedDemoData?: () => Promise<void> })
        .seedDemoData?.()
        .catch(() => undefined);
    }
  }, [actor, isFetching, seeded]);

  const handleLogout = () => {
    logout();
    navigate({ to: "/login" });
  };

  const SidebarContent = () => {
    if (role === UserRole.student) {
      return (
        <StudentSidebar
          onLogout={handleLogout}
          onClose={() => setMobileOpen(false)}
        />
      );
    }
    if (role === UserRole.faculty) {
      return (
        <FacultySidebar
          onLogout={handleLogout}
          onClose={() => setMobileOpen(false)}
        />
      );
    }
    if (role === UserRole.admin) {
      return (
        <AdminSidebar
          onLogout={handleLogout}
          onClose={() => setMobileOpen(false)}
        />
      );
    }
    return null;
  };

  if (isLoading) {
    return (
      <div
        className="min-h-screen bg-background flex items-center justify-center"
        data-ocid="layout.loading_state"
      >
        <div className="text-center space-y-3">
          <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
          <p className="text-muted-foreground text-sm">
            Loading your dashboard…
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col bg-background"
      data-ocid="layout.page"
    >
      <TopHeader
        profile={profile}
        onMenuToggle={() => setMobileOpen((v) => !v)}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Desktop sidebar */}
        <aside
          style={{ width: SIDEBAR_WIDTH }}
          className="hidden md:flex flex-col shrink-0 bg-secondary border-r border-sidebar-border overflow-y-auto"
          data-ocid="layout.sidebar"
        >
          <SidebarContent />
        </aside>

        {/* Mobile overlay */}
        {mobileOpen && (
          <div
            className="fixed inset-0 z-40 md:hidden"
            data-ocid="layout.mobile_overlay"
            onClick={() => setMobileOpen(false)}
            onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
            role="presentation"
          >
            <div className="absolute inset-0 bg-black/50" />
            <aside
              style={{ width: SIDEBAR_WIDTH }}
              className="relative h-full bg-secondary flex flex-col overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              onKeyDown={(e) => e.stopPropagation()}
            >
              <SidebarContent />
            </aside>
          </div>
        )}

        {/* Main content */}
        <main
          className={cn("flex-1 overflow-y-auto bg-background", "min-w-0")}
          data-ocid="layout.main"
        >
          <Outlet />
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-card border-t border-border px-6 py-3 text-center shrink-0">
        <p className="text-xs text-muted-foreground">
          © {new Date().getFullYear()}. Built with love using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>

      <Toaster richColors position="top-right" />
    </div>
  );
}
