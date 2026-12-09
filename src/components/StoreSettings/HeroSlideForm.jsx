
import DynamicForm from "../Form/DynamicForm";

function HeroSlideForm({
  onSubmit,
  loading = false,
  initialData = {},
}) {
  const fields = [
    {
      name: "title",
      label: "Slide Title",
      type: "text",
      placeholder: "Enter slide title",
      value: initialData.title || "",
      required: true,
    },
    {
      name: "description",
      label: "Slide Description",
      type: "textarea",
      placeholder: "Enter slide description",
      value: initialData.description || "",
      fullWidth: true,
    },
    {
      name: "image",
      label: "Upload Slide Image",
      type: "file",
      accept: "image/*",
      required: !initialData.image,
      fullWidth: true,
    },
    {
      name: "buttonText",
      label: "Button Text",
      type: "text",
      placeholder: "e.g. Shop Now",
      value: initialData.buttonText || "Shop Now",
    },
    {
      name: "buttonLink",
      label: "Button Link",
      type: "text",
      placeholder: "e.g. /products",
      value: initialData.buttonLink || "/products",
    },
    {
      name: "order",
      label: "Display Order",
      type: "number",
      value: initialData.order ?? 1,
      min: 1,
      required: true,
    },
    {
      name: "isActive",
      label: "Slide is Active",
      type: "checkbox",
      defaultChecked: initialData.isActive ?? true,
      fullWidth: true,
    },
  ];

  return (
    <div className="space-y-4">
      {initialData.image && (
        <div>
          <p className="mb-2 text-sm font-medium text-gray-700">
            Current Image
          </p>

          <img
            src={initialData.image}
            alt="Current hero slide"
            className="h-48 w-full rounded-xl object-cover"
          />
        </div>
      )}

      <DynamicForm
        title={initialData.id ? "Edit Hero Slide" : "Add Hero Slide"}
        description="Manage your homepage hero slide."
        fields={fields}
        submitText={initialData.id ? "Update Slide" : "Add Slide"}
        onSubmit={onSubmit}
        loading={loading}
      />
    </div>
  );
}

export default HeroSlideForm;
