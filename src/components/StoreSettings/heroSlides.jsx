
import { useEffect, useState } from "react";
import { FiEdit2, FiPlus, FiTrash2 } from "react-icons/fi";

import useFetch from "../../hooks/useFetch";
import HeroSlideForm from "./HeroSlideForm";

const CLOUDINARY_URL = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`;

function HeroSlides() {
  const { data, loading, error, sendData } = useFetch("settings/heroSlides");

  const [slides, setSlides] = useState([]);
  const [editingSlide, setEditingSlide] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (data) {
      const formattedSlides = Object.entries(data)
        .map(([key, slide]) => ({
          ...slide,
          firebaseKey: key,
        }))
        .sort((a, b) => Number(a.order) - Number(b.order));

      setSlides(formattedSlides);
    } else {
      setSlides([]);
    }
  }, [data]);

  const uploadImage = async (file) => {
    const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      throw new Error("Cloudinary configuration is missing.");
    }

    const uploadData = new FormData();

    uploadData.append("file", file);
    uploadData.append("upload_preset", uploadPreset);

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
      {
        method: "POST",
        body: uploadData,
      }
    );

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error?.message || "Image upload failed.");
    }

    return result.secure_url;
  };

  const handleSubmit = async (formData) => {
    setSaving(true);
    setFormError("");

    try {
      const imageFile =
        typeof File !== "undefined" && formData.image instanceof File
          ? formData.image
          : null;

      let imageUrl = editingSlide?.image || "";

      if (imageFile && imageFile.size > 0) {
        imageUrl = await uploadImage(imageFile);
      }

      if (!imageUrl) {
        throw new Error("Please select an image for this slide.");
      }

      const slideData = {
        ...formData,
        image: imageUrl,
        order: Number(formData.order),
      };

      if (editingSlide) {
        await sendData(
          "PATCH",
          slideData,
          editingSlide.firebaseKey,
          "settings/heroSlides"
        );
      } else {
        const newSlide = {
          ...slideData,
          id: `slide-${Date.now()}`,
        };

        await sendData(
          "POST",
          newSlide,
          "",
          "settings/heroSlides"
        );
      }

      setShowForm(false);
      setEditingSlide(null);
    } catch (err) {
      setFormError(err.message || "Failed to save hero slide.");
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (slide) => {
    setEditingSlide(slide);
    setFormError("");
    setShowForm(true);
  };

  const handleDelete = async (slide) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this slide?"
    );

    if (!confirmed) return;

    try {
      await sendData(
        "DELETE",
        null,
        slide.firebaseKey,
        "settings/heroSlides"
      );
    } catch (err) {
      setFormError(err.message || "Failed to delete slide.");
    }
  };

  const handleAdd = () => {
    setEditingSlide(null);
    setFormError("");
    setShowForm((previous) => !previous);
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-[#25213b]">
            Hero Slides
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Manage your homepage hero slider.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center gap-2 rounded-xl bg-[#6425ff] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5018dc]"
        >
          <FiPlus />
          Add New Slide
        </button>
      </div>

      {showForm && (
        <HeroSlideForm
          key={editingSlide?.firebaseKey || "new-slide"}
          initialData={editingSlide || {}}
          onSubmit={handleSubmit}
          loading={saving}
        />
      )}

      {formError && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
          {formError}
        </p>
      )}

      {loading && (
        <p className="text-sm text-gray-500">
          Loading hero slides...
        </p>
      )}

      {error && (
        <p className="text-sm text-red-500">
          Failed to load hero slides.
        </p>
      )}

      {!loading && slides.length === 0 && (
        <div className="rounded-xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
          No hero slides found. Add your first slide.
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {slides.map((slide) => (
          <div
            key={slide.firebaseKey}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white"
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="h-48 w-full object-cover"
            />

            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-[#25213b]">
                    {slide.title}
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {slide.description}
                  </p>
                </div>

                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs ${
                    slide.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {slide.isActive ? "Active" : "Inactive"}
                </span>
              </div>

              <p className="text-xs text-gray-400">
                Display Order: {slide.order}
              </p>

              <div className="flex justify-end gap-2 border-t border-gray-100 pt-3">
                <button
                  onClick={() => handleEdit(slide)}
                  className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                  aria-label="Edit slide"
                >
                  <FiEdit2 size={17} />
                </button>

                <button
                  onClick={() => handleDelete(slide)}
                  className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                  aria-label="Delete slide"
                >
                  <FiTrash2 size={17} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HeroSlides;
