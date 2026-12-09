
import { useEffect, useState } from "react";
import {
  FiShield,
  FiLock,
  FiMonitor,
  FiSmartphone,
  FiClock,
  FiKey,
  FiCheckCircle,
  FiAlertCircle,
  FiChevronRight,
} from "react-icons/fi";

import useFetch from "../../hooks/useFetch";

export default function SecuritySettings() {
  const {
    data: securityData,
    loading,
    error,
    sendData,
  } = useFetch("settings/security");

  const [settings, setSettings] = useState({
    twoFactorEnabled: false,
    loginAlerts: true,
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    if (securityData) {
      setSettings({
        twoFactorEnabled:
          securityData.twoFactorEnabled ?? false,
        loginAlerts:
          securityData.loginAlerts ?? true,
      });
    }
  }, [securityData]);

  const handleSettingChange = (e) => {
    const { name, checked } = e.target;

    setSettings((prev) => ({
      ...prev,
      [name]: checked,
    }));

    setSuccess("");
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();

    setSaving(true);
    setSuccess("");
    setSaveError("");

    try {
      await sendData(
        "PUT",
        {
          ...settings,
          updatedAt: Date.now(),
        },
        "",
        "settings/security"
      );

      setSuccess("Security preferences saved successfully.");
    } catch {
      setSaveError("Failed to save security preferences.");
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;

    setPasswordData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();

    setSuccess("");
    setSaveError("");

    if (passwordData.newPassword.length < 6) {
      setSaveError(
        "Your new password must contain at least 6 characters."
      );
      return;
    }

    if (
      passwordData.newPassword !==
      passwordData.confirmPassword
    ) {
      setSaveError("New passwords do not match.");
      return;
    }

    setSaveError(
      "Password change is not connected yet. It requires Firebase Authentication REST API."
    );
  };

  const inputClass =
    "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6425ff] focus:ring-2 focus:ring-[#6425ff]/10";

  const Toggle = ({ name, checked, onChange }) => (
    <label className="relative inline-flex shrink-0 cursor-pointer items-center">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="peer sr-only"
      />

      <span className="h-6 w-11 rounded-full bg-gray-200 transition peer-checked:bg-[#6425ff] peer-focus:ring-4 peer-focus:ring-[#6425ff]/10" />

      <span className="absolute left-1 top-1 h-4 w-4 rounded-full bg-white transition peer-checked:translate-x-5" />
    </label>
  );

  const SectionTitle = ({ icon: Icon, title, description }) => (
    <div className="mb-6 flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6425ff]/10 text-[#6425ff]">
        <Icon size={20} />
      </div>

      <div>
        <h3 className="font-semibold text-gray-900">
          {title}
        </h3>

        <p className="mt-1 text-sm text-gray-500">
          {description}
        </p>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6">
        <p className="text-sm text-gray-500">
          Loading security settings...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Security Settings
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Protect your account and manage security preferences.
        </p>
      </div>

      {/* Account Security Overview */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#a6f7e2]/40 text-emerald-600">
              <FiShield size={28} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-900">
                Account Security
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Manage your account protection.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-700">
            <FiAlertCircle size={17} />
            Authentication not connected
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Authentication
            </p>

            <p className="mt-2 font-medium text-gray-900">
              Not configured in this dashboard
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4">
            <p className="text-sm text-gray-500">
              Two-factor authentication
            </p>

            <p className="mt-2 font-medium text-gray-900">
              {settings.twoFactorEnabled
                ? "Enabled in preferences"
                : "Not enabled"}
            </p>
          </div>
        </div>
      </div>

      {/* Change Password */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <SectionTitle
          icon={FiLock}
          title="Change Password"
          description="Update your account password."
        />

        <form
          onSubmit={handlePasswordSubmit}
          className="space-y-5"
        >
          <div>
            <label
              htmlFor="currentPassword"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Current Password
            </label>

            <input
              id="currentPassword"
              name="currentPassword"
              type="password"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              className={inputClass}
              placeholder="Enter current password"
              required
            />
          </div>

          <div>
            <label
              htmlFor="newPassword"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              New Password
            </label>

            <input
              id="newPassword"
              name="newPassword"
              type="password"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              className={inputClass}
              placeholder="Enter new password"
              minLength={6}
              required
            />
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Confirm New Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={passwordData.confirmPassword}
              onChange={handlePasswordChange}
              className={inputClass}
              placeholder="Confirm new password"
              minLength={6}
              required
            />
          </div>

          <button
            type="submit"
            className="rounded-xl bg-[#6425ff] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5218df]"
          >
            Update Password
          </button>
        </form>
      </div>

      {/* Two Factor Authentication */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <SectionTitle
          icon={FiKey}
          title="Two-Factor Authentication"
          description="Add another layer of protection to your account."
        />

        <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Two-factor authentication
            </h4>

            <p className="mt-1 text-sm text-gray-500">
              Preference only. Actual 2FA requires an authentication provider.
            </p>
          </div>

          <Toggle
            name="twoFactorEnabled"
            checked={settings.twoFactorEnabled}
            onChange={handleSettingChange}
          />
        </div>
      </div>

      {/* Login Alerts */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <SectionTitle
          icon={FiAlertCircle}
          title="Login Alerts"
          description="Manage your login alert preferences."
        />

        <div className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 p-4">
          <div>
            <h4 className="text-sm font-medium text-gray-900">
              Login notifications
            </h4>

            <p className="mt-1 text-sm text-gray-500">
              Save your preference for login notifications.
            </p>
          </div>

          <Toggle
            name="loginAlerts"
            checked={settings.loginAlerts}
            onChange={handleSettingChange}
          />
        </div>
      </div>

      {/* Active Sessions */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <SectionTitle
          icon={FiMonitor}
          title="Active Sessions"
          description="Review devices connected to your account."
        />

        <div className="flex items-center gap-4 rounded-xl border border-gray-100 p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
            <FiMonitor size={21} />
          </div>

          <div className="flex-1">
            <h4 className="text-sm font-medium text-gray-900">
              Current Dashboard
            </h4>

            <p className="mt-1 text-sm text-gray-500">
              Session tracking is not connected.
            </p>
          </div>

          <span className="rounded-lg bg-gray-100 px-3 py-1.5 text-xs text-gray-500">
            Not tracked
          </span>
        </div>

        <div className="mt-3 flex items-center gap-4 rounded-xl border border-gray-100 p-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-100 text-gray-600">
            <FiSmartphone size={21} />
          </div>

          <div className="flex-1">
            <h4 className="text-sm font-medium text-gray-900">
              Other Devices
            </h4>

            <p className="mt-1 text-sm text-gray-500">
              No session data available.
            </p>
          </div>

          <FiChevronRight className="text-gray-400" />
        </div>
      </div>

      {/* Login Activity */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <SectionTitle
          icon={FiClock}
          title="Login Activity"
          description="Review recent account activity."
        />

        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-gray-200 px-6 py-10 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-100 text-gray-500">
            <FiClock size={22} />
          </div>

          <h4 className="mt-4 text-sm font-medium text-gray-900">
            No activity available
          </h4>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            Login history will appear here after secure
            activity tracking is implemented.
          </p>
        </div>
      </div>

      {/* Save Preferences */}
      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-semibold text-gray-900">
              Save Security Preferences
            </h3>

            <p className="mt-1 text-sm text-gray-500">
              Save your selected dashboard preferences to Firebase.
            </p>
          </div>

          <button
            type="button"
            onClick={handleSaveSettings}
            disabled={saving}
            className="rounded-xl bg-[#6425ff] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#5218df] disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>

        {success && (
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700">
            <FiCheckCircle size={18} />
            {success}
          </div>
        )}

        {(error || saveError) && (
          <div className="mt-4 rounded-xl bg-red-50 p-4 text-sm text-red-600">
            {saveError || "Failed to load security preferences."}
          </div>
        )}
      </div>
    </div>
  );
}
