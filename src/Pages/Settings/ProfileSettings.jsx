import React from 'react'

import { useState } from "react";

import DynamicForm from "../../components/Form/DynamicForm"
import useFetch from "../../hooks/useFetch";

export default function ProfileSettings() {
  const {
    data: profileData,
    loading,
    error,
    sendData,
  } = useFetch("settings/profile");

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  const fields = [
    {
      name: "fullName",
      label: "Full Name",
      type: "text",
      placeholder: "Enter your full name",
      required: true,
      defaultValue: profileData?.fullName || "",
    },
    {
      name: "email",
      label: "Email Address",
      type: "email",
      placeholder: "Enter your email",
      required: true,
      defaultValue: profileData?.email || "",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "text",
      placeholder: "Enter your phone number",
      defaultValue: profileData?.phone || "",
    },
    {
      name: "avatarUrl",
      label: "Profile Image URL",
      type: "text",
      placeholder: "Enter your image URL",
      defaultValue: profileData?.avatarUrl || "",
    },
    {
      name: "bio",
      label: "Bio",
      type: "textarea",
      placeholder: "Write something about yourself",
      defaultValue: profileData?.bio || "",
    },
  ];

  const handleSubmit = async (formData) => {
    setSaving(true);
    setSuccess(false);
    setSaveError("");

    try {
      const profile = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        avatarUrl: formData.avatarUrl,
        bio: formData.bio,
        updatedAt: Date.now(),
      };

      await sendData("PUT", profile, "", "settings/profile");

      setSuccess(true);
    } catch (err) {
      setSaveError("Failed to save profile. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-2xl bg-white p-6">
        <p className="text-sm text-gray-500">
          Loading profile...
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-gray-900">
          Profile Settings
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage your personal information and profile.
        </p>
      </div>

      {error && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          Failed to load profile.
        </div>
      )}

      {success && (
        <div className="rounded-xl bg-green-50 p-4 text-sm text-green-700">
          Profile updated successfully.
        </div>
      )}

      {saveError && (
        <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600">
          {saveError}
        </div>
      )}

      <div className="rounded-2xl border border-gray-100 bg-white p-6">
        <DynamicForm
          title="Personal Information"
          description="Update your account information."
          fields={fields}
          submitText={saving ? "Saving..." : "Save Changes"}
          onSubmit={handleSubmit}
          loading={saving}
        />
      </div>
    </div>
  );
}
