import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, GraduationCap, LogIn } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const DEMO_CREDENTIALS = {
  student: { id: "STU2024001", pin: "123456" },
  faculty: { id: "FAC2024001", pin: "654321" },
  admin: { id: "ADM2024001", pin: "Admin@123" },
};

type RoleKey = keyof typeof DEMO_CREDENTIALS;

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginStatus } = useInternetIdentity();

  const [role, setRole] = useState<RoleKey>("student");
  const [userId, setUserId] = useState("");
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isConnecting = loginStatus === "logging-in" || isLoading;

  const handleDemoLogin = async (loginRole: RoleKey = role) => {
    setIsLoading(true);
    try {
      await login();
      sessionStorage.setItem("erpAuth", loginRole);
      toast.success(`Logged in as ${loginRole} (demo mode)`);
      if (loginRole === "faculty") navigate({ to: "/faculty" });
      else if (loginRole === "admin") navigate({ to: "/admin" });
      else navigate({ to: "/student" });
    } catch {
      toast.error("Authentication failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const creds = DEMO_CREDENTIALS[role];
    if (userId !== creds.id || pin !== creds.pin) {
      toast.error("Invalid credentials. Try the demo button below.");
      return;
    }
    await handleDemoLogin();
  };

  return (
    <div className="min-h-screen bg-background flex" data-ocid="login.page">
      {/* Left branding panel */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] bg-secondary p-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <GraduationCap size={22} className="text-primary-foreground" />
          </div>
          <div>
            <p className="text-sidebar-foreground font-display font-bold text-lg leading-tight">
              HITAM ERP
            </p>
            <p className="text-sidebar-foreground/60 text-xs">
              Academic Management System
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <h1 className="text-sidebar-foreground font-display text-4xl font-bold leading-tight">
              Smart Academic
              <br />
              Management
            </h1>
            <p className="mt-4 text-sidebar-foreground/60 text-base leading-relaxed">
              AI-powered attendance tracking, performance analytics, and
              academic guidance — all in one platform.
            </p>
          </div>

          <div className="space-y-3">
            {[
              "Real-time attendance tracking",
              "AI-powered academic insights",
              "Predictive performance analytics",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-primary/30 border border-primary/50 flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-primary" />
                </div>
                <span className="text-sidebar-foreground/80 text-sm">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sidebar-foreground/30 text-xs">
          © {new Date().getFullYear()} HITAM ERP — Built with caffeine.ai
        </p>
      </div>

      {/* Right login form */}
      <div className="flex-1 flex items-center justify-center p-6 bg-muted/20">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <GraduationCap size={22} className="text-primary-foreground" />
            </div>
            <div>
              <p className="font-display font-bold text-lg text-foreground leading-tight">
                HITAM ERP
              </p>
              <p className="text-muted-foreground text-xs">
                Academic Management System
              </p>
            </div>
          </div>

          <div>
            <h2 className="text-foreground font-display text-2xl font-bold">
              Welcome back
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Sign in to your account to continue
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            data-ocid="login.form"
          >
            {/* Role selector */}
            <div className="space-y-1.5">
              <Label
                htmlFor="role"
                className="text-sm font-medium text-foreground"
              >
                Login as
              </Label>
              <Select
                value={role}
                onValueChange={(v) => {
                  setRole(v as RoleKey);
                  setUserId(DEMO_CREDENTIALS[v as RoleKey].id);
                  setPin(DEMO_CREDENTIALS[v as RoleKey].pin);
                }}
              >
                <SelectTrigger
                  data-ocid="login.role_select"
                  className="bg-card"
                >
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="student" data-ocid="login.role.student">
                    Student
                  </SelectItem>
                  <SelectItem value="faculty" data-ocid="login.role.faculty">
                    Faculty
                  </SelectItem>
                  <SelectItem value="admin" data-ocid="login.role.admin">
                    Admin
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* User ID */}
            <div className="space-y-1.5">
              <Label
                htmlFor="userId"
                className="text-sm font-medium text-foreground"
              >
                {role === "student"
                  ? "Student ID"
                  : role === "faculty"
                    ? "Faculty ID"
                    : "Admin ID"}
              </Label>
              <Input
                id="userId"
                type="text"
                placeholder={`Enter your ${role} ID`}
                value={userId}
                onChange={(e) => setUserId(e.target.value)}
                data-ocid="login.user_id_input"
                className="bg-card"
              />
            </div>

            {/* PIN/Password */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <Label
                  htmlFor="pin"
                  className="text-sm font-medium text-foreground"
                >
                  Password / PIN
                </Label>
                <button
                  type="button"
                  className="text-xs text-primary hover:underline"
                  data-ocid="login.forgot_password_link"
                  onClick={() =>
                    toast.info(
                      "Please contact your administrator to reset your password.",
                    )
                  }
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Input
                  id="pin"
                  type={showPin ? "text" : "password"}
                  placeholder="Enter your password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  data-ocid="login.pin_input"
                  className="bg-card pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                  aria-label={showPin ? "Hide password" : "Show password"}
                  data-ocid="login.toggle_pin_button"
                >
                  {showPin ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full"
              disabled={isConnecting}
              data-ocid="login.submit_button"
            >
              {isConnecting ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  Signing in…
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <LogIn size={16} />
                  Sign in
                </span>
              )}
            </Button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Demo mode */}
          <div className="space-y-3">
            <p className="text-center text-xs text-muted-foreground">
              Quick demo access — no setup required
            </p>
            <div className="grid grid-cols-3 gap-2">
              {(["student", "faculty", "admin"] as RoleKey[]).map((r) => (
                <Button
                  key={r}
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setRole(r);
                    handleDemoLogin(r);
                  }}
                  disabled={isConnecting}
                  data-ocid={`login.demo_${r}_button`}
                  className="capitalize text-xs"
                >
                  {r}
                </Button>
              ))}
            </div>
          </div>

          {/* Internet Identity */}
          <div className="pt-2 border-t border-border">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="w-full text-xs text-muted-foreground"
              onClick={() => login()}
              disabled={isConnecting}
              data-ocid="login.internet_identity_button"
            >
              <img
                src="/assets/images/icp-logo.svg"
                alt="ICP"
                className="w-4 h-4 mr-1.5"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              Connect with Internet Identity
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
