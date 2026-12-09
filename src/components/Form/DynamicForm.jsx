
function DynamicForm({
  title,
  description,
  fields,
  submitText = "Submit",
  onSubmit,
  loading = false,
}) {
  const renderField = (field) => {
    const commonProps = {
      id: field.name,
      name: field.name,
      required: field.required || false,
      placeholder: field.placeholder || "",
      className:
        "w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#6425ff] focus:ring-2 focus:ring-[#6425ff]/10",
    };

    switch (field.type) {
      case "textarea":
        return (
          <textarea
            {...commonProps}
            rows={field.rows || 4}
          />
        );

      case "select":
        return (
          <select {...commonProps} defaultValue={field.value ?? ""}>
            <option value="" disabled>
              {field.placeholder || "Select an option"}
            </option>

            {field.options?.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case "file":
        return (
          <input
            {...commonProps}
            type="file"
            accept={field.accept || "image/*"}
            multiple={field.multiple || false}
            className="w-full rounded-xl border border-gray-200 p-3 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#6425ff]/10 file:px-3 file:py-2 file:text-[#6425ff]"
          />
        );

      case "checkbox":
        return (
          <input
            id={field.name}
            name={field.name}
            type="checkbox"
            value="true"
            defaultChecked={field.defaultChecked || false}
            className="h-4 w-4 accent-[#6425ff]"
          />
        );

      default:
        return (
          <input
            {...commonProps}
            type={field.type || "text"}
            min={field.min}
            max={field.max}
          />
        );
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const data = {};

    fields.forEach((field) => {
      const value = formData.get(field.name);

      if (field.type === "checkbox") {
        data[field.name] = formData.has(field.name);
      } else if (field.type === "number") {
        data[field.name] = value === "" || value === null
          ? ""
          : Number(value);
      } else {
        data[field.name] = value ?? "";
      }
    });

    onSubmit?.(data, e.currentTarget);
  };

  return (
    <form
      onSubmit={handleFormSubmit}
      className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
    >
      <div className="mb-6">
        {title && (
          <h2 className="text-xl font-bold text-[#25213b]">
            {title}
          </h2>
        )}

        {description && (
          <p className="mt-1 text-sm text-gray-400">
            {description}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {fields.map((field) => (
          <div
            key={field.name}
            className={field.fullWidth ? "md:col-span-2" : ""}
          >
            {field.type !== "checkbox" && (
              <label
                htmlFor={field.name}
                className="mb-2 block text-sm font-medium text-[#25213b]"
              >
                {field.label}
              </label>
            )}

            <div className="flex items-center gap-2">
              {field.type === "checkbox" && (
                <label
                  htmlFor={field.name}
                  className="text-sm font-medium text-[#25213b]"
                >
                  {field.label}
                </label>
              )}

              {renderField(field)}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="rounded-xl bg-[#6425ff] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5018dc] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? "Submitting..." : submitText}
        </button>
      </div>
    </form>
  );
}

export default DynamicForm;
