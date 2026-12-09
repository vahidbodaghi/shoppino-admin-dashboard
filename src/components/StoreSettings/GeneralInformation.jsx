
import { useEffect, useState } from "react";

import DynamicForm from "../Form/DynamicForm";
import useFetch from "../../hooks/useFetch"

function GeneralInformation() {
  const { data, loading, error, sendData } = useFetch("settings/general");

  const [store, setStore] = useState({
    name: "",
    logo: "",
    email: "",
    phone: "",
    address: "",
    description: "",
    isActive: true,
  });

  useEffect(() => {
    if (data) {
      setStore({
        name: data.name || "",
        logo: data.logo || "",
        email: data.email || "",
        phone: data.phone || "",
        address: data.address || "",
        description: data.description || "",
        isActive: data.isActive ?? true,
      });
    }
  }, [data]);

  const fields = [
    {
      name: "name",
      label: "Store Name",
      type: "text",
      placeholder: "Enter your store name",
      required: true,
    },
    {
      name: "logo",
      label: "Logo URL",
      type: "url",
      placeholder: "Enter your logo URL",
    },
    {
      name: "email",
      label: "Store Email",
      type: "email",
      placeholder: "Enter store email",
      required: true,
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "Enter phone number",
    },
    {
      name: "address",
      label: "Store Address",
      type: "text",
      placeholder: "Enter store address",
      fullWidth: true,
    },
    {
      name: "description",
      label: "Store Description",
      type: "textarea",
      placeholder: "Describe your store...",
      fullWidth: true,
    },
    {
      name: "isActive",
      label: "Store is active",
      type: "checkbox",
      defaultChecked: store.isActive,
      fullWidth: true,
    },
  ];

  const handleSubmit = async (formData) => {
    await sendData("PUT", formData, "", "settings/general");
  };

  if (loading && !data) {
    return <p className="p-6 text-gray-500">Loading store information...</p>;
  }

  return (
    <div>
      <DynamicForm
        title="General Information"
        description="Manage your store's basic information."
        fields={fields}
        submitText="Save Changes"
        onSubmit={handleSubmit}
        loading={loading}
      />

      {error && (
        <p className="mt-3 text-sm text-red-500">
          Failed to load store information.
        </p>
      )}
    </div>
  );
}

export default GeneralInformation;
