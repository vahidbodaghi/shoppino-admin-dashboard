
import { useEffect, useState } from "react";

import DynamicForm from "../Form/DynamicForm";
import useFetch from "../../hooks/useFetch";

function DiscountSettings() {
  const { data, loading, error, sendData } = useFetch("settings/discount");

  const [discount, setDiscount] = useState({
    enabled: true,
    title: "",
    description: "",
    discountType: "percentage",
    discountValue: 20,
    code: "",
    showInTopbar: true,
    isActive: true,
  });

  useEffect(() => {
    if (data) {
      setDiscount((prev) => ({
        ...prev,
        ...data,
      }));
    }
  }, [data]);

  const fields = [
    {
      name: "enabled",
      label: "Enable Discount",
      type: "checkbox",
      defaultChecked: discount.enabled,
      fullWidth: true,
    },
    {
      name: "title",
      label: "Discount Title",
      type: "text",
      placeholder: "e.g. Special Offer",
      value: discount.title,
      required: true,
    },
    {
      name: "code",
      label: "Discount Code",
      type: "text",
      placeholder: "e.g. WELCOME20",
      value: discount.code,
    },
    {
      name: "description",
      label: "Discount Description",
      type: "textarea",
      placeholder: "Describe your discount...",
      value: discount.description,
      fullWidth: true,
    },
    {
      name: "discountType",
      label: "Discount Type",
      type: "select",
      placeholder: "Select discount type",
      options: [
        { label: "Percentage (%)", value: "percentage" },
        { label: "Fixed Amount ($)", value: "fixed" },
      ],
      value: discount.discountType,
      required: true,
    },
    {
      name: "discountValue",
      label: "Discount Value",
      type: "number",
      placeholder: "Enter discount value",
      value: discount.discountValue,
      min: 1,
      required: true,
    },
    {
      name: "showInTopbar",
      label: "Show Discount in Topbar",
      type: "checkbox",
      defaultChecked: discount.showInTopbar,
      fullWidth: true,
    },
    {
      name: "isActive",
      label: "Discount is Active",
      type: "checkbox",
      defaultChecked: discount.isActive,
      fullWidth: true,
    },
  ];

  const handleSubmit = async (formData) => {
    await sendData("PUT", formData, "", "settings/discount");
  };

  if (loading && !data) {
    return <p className="p-6 text-gray-500">Loading discount settings...</p>;
  }

  return (
    <div>
      <DynamicForm
        title="Discount Settings"
        description="Manage your store discount and promotional message."
        fields={fields}
        submitText="Save Discount Settings"
        onSubmit={handleSubmit}
        loading={loading}
      />

      {error && (
        <p className="mt-3 text-sm text-red-500">
          Failed to load discount settings.
        </p>
      )}
    </div>
  );
}

export default DiscountSettings;
