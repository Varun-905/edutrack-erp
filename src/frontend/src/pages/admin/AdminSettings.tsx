import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import {
  Bell,
  Building2,
  Eye,
  EyeOff,
  Key,
  Save,
  Settings2,
  Shield,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function AdminSettings() {
  const [geminiKey, setGeminiKey] = useState(
    "AIza••••••••••••••••••••••••••••",
  );
  const [showKey, setShowKey] = useState(false);
  const [threshold, setThreshold] = useState(75);
  const [academicYear, setAcademicYear] = useState("2023-24");
  const [institutionName, setInstitutionName] = useState(
    "HITAM College of Engineering",
  );
  const [emailNotif, setEmailNotif] = useState(true);
  const [riskAlerts, setRiskAlerts] = useState(true);
  const [autoSeed, setAutoSeed] = useState(true);
  const [saving, setSaving] = useState(false);

  const handleSave = () => {
    setSaving(true);
    setTimeout(() => {
      setSaving(false);
      toast.success("Settings saved successfully");
    }, 800);
  };

  return (
    <div className="p-6 space-y-6 max-w-3xl" data-ocid="admin.settings.page">
      <div>
        <h1 className="text-2xl font-bold font-display text-foreground">
          Settings
        </h1>
        <p className="text-sm text-muted-foreground">
          Configure system preferences and integrations
        </p>
      </div>

      {/* Institution Settings */}
      <div
        className="data-card space-y-5"
        data-ocid="admin.settings.institution.section"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-primary/10">
            <Building2 size={16} className="text-primary" />
          </div>
          <div>
            <h2 className="font-semibold font-display text-foreground">
              Institution Settings
            </h2>
            <p className="text-xs text-muted-foreground">
              Basic system information
            </p>
          </div>
        </div>
        <Separator />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <Label htmlFor="inst-name">Institution Name</Label>
            <Input
              id="inst-name"
              value={institutionName}
              onChange={(e) => setInstitutionName(e.target.value)}
              data-ocid="admin.settings.institution_name_input"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="acad-year">Academic Year</Label>
            <select
              id="acad-year"
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
              className="w-full h-9 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              data-ocid="admin.settings.academic_year_select"
            >
              {["2022-23", "2023-24", "2024-25", "2025-26"].map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Attendance Settings */}
      <div
        className="data-card space-y-5"
        data-ocid="admin.settings.attendance.section"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-emerald-50">
            <Settings2 size={16} className="text-emerald-600" />
          </div>
          <div>
            <h2 className="font-semibold font-display text-foreground">
              Attendance Configuration
            </h2>
            <p className="text-xs text-muted-foreground">
              Thresholds and attendance rules
            </p>
          </div>
        </div>
        <Separator />
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="att-threshold">
              Minimum Attendance Threshold ({threshold}%)
            </Label>
            <div className="flex items-center gap-4">
              <input
                id="att-threshold"
                type="range"
                min={50}
                max={90}
                step={5}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="flex-1 h-2 appearance-none rounded-full bg-muted cursor-pointer accent-primary"
                data-ocid="admin.settings.threshold_input"
              />
              <span className="w-14 text-center font-bold text-foreground text-sm border border-border rounded px-2 py-1">
                {threshold}%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Students below this threshold will be flagged as at-risk and
              ineligible for exams.
            </p>
          </div>
          <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-border">
            <div>
              <p className="text-sm font-medium text-foreground">
                Current threshold
              </p>
              <p className="text-xs text-muted-foreground">
                Students must attend at least {threshold}% of classes
              </p>
            </div>
            <span className="text-lg font-bold text-primary">{threshold}%</span>
          </div>
        </div>
      </div>

      {/* AI Integration */}
      <div
        className="data-card space-y-5"
        data-ocid="admin.settings.ai.section"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-50">
            <Key size={16} className="text-blue-600" />
          </div>
          <div>
            <h2 className="font-semibold font-display text-foreground">
              AI Integration
            </h2>
            <p className="text-xs text-muted-foreground">
              Gemini API configuration for AI features
            </p>
          </div>
        </div>
        <Separator />
        <div className="space-y-1.5">
          <Label htmlFor="gemini-key">Gemini API Key</Label>
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Input
                id="gemini-key"
                type={showKey ? "text" : "password"}
                value={geminiKey}
                onChange={(e) => setGeminiKey(e.target.value)}
                className="pr-10 font-mono text-sm"
                data-ocid="admin.settings.gemini_key_input"
              />
              <button
                type="button"
                onClick={() => setShowKey((v) => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label={showKey ? "Hide API key" : "Show API key"}
                data-ocid="admin.settings.toggle_key_button"
              >
                {showKey ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Used for the AI chat assistant, attendance predictions, and faculty
            insights.
          </p>
        </div>
      </div>

      {/* Notification Settings */}
      <div
        className="data-card space-y-5"
        data-ocid="admin.settings.notifications.section"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-50">
            <Bell size={16} className="text-amber-600" />
          </div>
          <div>
            <h2 className="font-semibold font-display text-foreground">
              Notifications
            </h2>
            <p className="text-xs text-muted-foreground">
              Alert and notification preferences
            </p>
          </div>
        </div>
        <Separator />
        <div className="space-y-4">
          {[
            {
              id: "email-notif",
              label: "Email Notifications",
              desc: "Send email alerts for important system events",
              value: emailNotif,
              set: setEmailNotif,
              ocid: "admin.settings.email_notif_switch",
            },
            {
              id: "risk-alerts",
              label: "At-Risk Student Alerts",
              desc: "Notify faculty when students fall below threshold",
              value: riskAlerts,
              set: setRiskAlerts,
              ocid: "admin.settings.risk_alerts_switch",
            },
            {
              id: "auto-seed",
              label: "Demo Data Auto-seed",
              desc: "Automatically populate sample data on first load",
              value: autoSeed,
              set: setAutoSeed,
              ocid: "admin.settings.auto_seed_switch",
            },
          ].map(({ id, label, desc, value, set, ocid }) => (
            <div key={id} className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
              <Switch
                id={id}
                checked={value}
                onCheckedChange={set}
                data-ocid={ocid}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Security */}
      <div
        className="data-card space-y-5"
        data-ocid="admin.settings.security.section"
      >
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-red-50">
            <Shield size={16} className="text-red-600" />
          </div>
          <div>
            <h2 className="font-semibold font-display text-foreground">
              Security & Platform
            </h2>
            <p className="text-xs text-muted-foreground">
              System security information
            </p>
          </div>
        </div>
        <Separator />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: "Platform", value: "Internet Computer (ICP)" },
            { label: "Authentication", value: "Internet Identity" },
            { label: "Data Storage", value: "Motoko Canister State" },
            { label: "ERP Version", value: "HITAM ERP v1.0" },
          ].map(({ label, value }) => (
            <div
              key={label}
              className="p-3 rounded-lg bg-muted/30 border border-border"
            >
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="text-sm font-medium text-foreground mt-0.5">
                {value}
              </p>
            </div>
          ))}
        </div>
        <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
          <p className="text-xs font-medium text-primary">
            Powered by Caffeine AI
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Built on the Internet Computer for immutable, tamper-proof academic
            records.
          </p>
        </div>
      </div>

      {/* Save button */}
      <div className="flex justify-end pt-2">
        <Button
          onClick={handleSave}
          disabled={saving}
          className="gap-2 min-w-36"
          data-ocid="admin.settings.save_button"
        >
          <Save size={15} />
          {saving ? "Saving..." : "Save Settings"}
        </Button>
      </div>
    </div>
  );
}
