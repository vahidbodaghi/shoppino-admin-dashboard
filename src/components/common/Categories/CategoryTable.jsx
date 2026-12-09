import { useState } from "react";
import useFetch from "../../../hooks/useFetch";

export default function CategoryTable() {
  const {
    data,
    loading,
    error,
    sendData,
  } = useFetch("categories");

  const [categoryName, setCategoryName] = useState("");

  const categories = data
    ? Object.entries(data).map(([id, category]) => ({
        id,
        ...category,
      }))
    : [];

  const handleAddCategory = async (event) => {
    event.preventDefault();

    const name = categoryName.trim();

    if (!name) return;

    try {
      await sendData("POST", { name });
      setCategoryName("");
    } catch (error) {
      console.error(error.message);
    }
  };

  const handleDeleteCategory = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      await sendData("DELETE", null, id);
    } catch (error) {
      console.error(error.message);
    }
  };

  if (loading) {
    return <p className="p-6">Loading categories...</p>;
  }

  if (error) {
    return (
      <p className="p-6 text-red-500">
        Failed to load categories.
      </p>
    );
  }

  return (
    <section className="space-y-6">
      {/* Add Category */}
      <form
        onSubmit={handleAddCategory}
        className="flex gap-3 rounded-2xl bg-white p-5 shadow-sm"
      >
        <input
          type="text"
          value={categoryName}
          onChange={(event) =>
            setCategoryName(event.target.value)
          }
          placeholder="Enter category name"
          className="flex-1 rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-purple-500"
        />

        <button
          type="submit"
          className="rounded-xl bg-[#6425ff] px-5 py-3 font-medium text-white"
        >
          Add Category
        </button>
      </form>

      {/* Categories Table */}
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 text-left">Category</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr
                key={category.id}
                className="border-t border-gray-100"
              >
                <td className="px-6 py-4">
                  {category.name}
                </td>

                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() =>
                      handleDeleteCategory(category.id)
                    }
                    className="rounded-lg px-3 py-2 text-red-500 hover:bg-red-50"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {categories.length === 0 && (
              <tr>
                <td
                  colSpan="2"
                  className="px-6 py-8 text-center text-gray-400"
                >
                  No categories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}