
import { useEffect, useState } from "react";
import {
  FiPlus,
  FiTrash2,
  FiSave,
  FiImage,
} from "react-icons/fi";

import useFetch from "../../hooks/useFetch";

const initialSlide = {
  title: "",
  description: "",
  image: "",
  buttonText: "Shop Now",
  buttonLink: "/products",
  isActive: true,
  order: 1,
};

function HeroSlides() {
  const {
    data,
    loading,
    error,
    sendData,
  } = useFetch("settings/heroSlides");

  const [slides, setSlides] = useState({});
  const [form, setForm] = useState(initialSlide);

  useEffect(() => {
    if (data) {
      setSlides(data);
    }
  }, [data]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleAddSlide = async (e) => {
    e.preventDefault();

    const id = `slide-${Date.now()}`;

    const newSlide = {
      ...form,
      id,
      order: Number(form.order),
    };

    const updatedSlides = {
      ...slides,
      [id]: newSlide,
    };

    await sendData(
      "PUT",
      updatedSlides,
      "",
      "settings/heroSlides"
    );

    setSlides(updatedSlides);
    setForm({
      ...initialSlide,
      order: Object.keys(updatedSlides).length + 1,
    });
  };

  const handleUpdateSlide = async (id, updatedSlide) => {
    const updatedSlides = {
      ...slides,
      [id]: updatedSlide,
    };

    await sendData(
      "PUT",
      updatedSlides,
      "",
      "settings/heroSlides"
    );

    setSlides(updatedSlides);
  };

  const handleDeleteSlide = async (id) => {
    const updatedSlides = { ...slides };
    delete updatedSlides[id];

    await sendData(
      "PUT",
      updatedSlides,
      "",
      "settings/heroSlides"
    );

    setSlides(updatedSlides);
  };

  if (loading) {
    return <p className="p-6">Loading hero slides...</p>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Hero Slides
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          Manage your homepage banners and promotional slides.
        </p>
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 p-4 text-red-600">
          Failed to load hero slides.
        </p>
      )}

      {/* Add New Slide */}
      <form
        onSubmit={handleAddSlide}
        className="space-y-5 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm"
      >
        <h2 className="text-lg font-semibold">
          Add New Slide
        </h2>

        <div className="grid gap-4 md:grid-cols-2">
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Slide Title"
            required
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
          />

          <input
            name="image"
            value={form.image}
            onChange={handleChange}
            placeholder="Image URL"
            required
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
          />

          <input
            name="buttonText"
            value={form.buttonText}
            onChange={handleChange}
            placeholder="Button Text"
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
          />

          <input
            name="buttonLink"
            value={form.buttonLink}
            onChange={handleChange}
            placeholder="Button Link"
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
          />

          <input
            name="order"
            type="number"
            min="1"
            value={form.order}
            onChange={handleChange}
            placeholder="Display Order"
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
          />
        </div>

        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Slide Description"
          rows={3}
          className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
        />

        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            name="isActive"
            checked={form.isActive}
            onChange={handleChange}
          />
          Slide is active
        </label>

        <button
          type="submit"
          className="flex items-center gap-2 rounded-xl bg-[#6425ff] px-5 py-3 font-medium text-white transition hover:bg-[#5018df]"
        >
          <FiPlus />
          Add Slide
        </button>
      </form>

      {/* Existing Slides */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold">
          Existing Slides
        </h2>

        {Object.values(slides)
          .sort((a, b) => a.order - b.order)
          .map((slide) => (
            <SlideCard
              key={slide.id}
              slide={slide}
              onUpdate={(updatedSlide) =>
                handleUpdateSlide(slide.id, updatedSlide)
              }
              onDelete={() => handleDeleteSlide(slide.id)}
            />
          ))}
      </div>
    </div>
  );
}

function SlideCard({ slide, onUpdate, onDelete }) {
  const [form, setForm] = useState(slide);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FiImage className="text-[#6425ff]" />
          <span className="font-semibold">
            {slide.title || "Untitled Slide"}
          </span>
        </div>

        <button
          type="button"
          onClick={onDelete}
          className="rounded-lg p-2 text-red-500 transition hover:bg-red-50"
          aria-label="Delete slide"
        >
          <FiTrash2 size={18} />
        </button>
      </div>

      {form.image && (
        <img
          src={form.image}
          alt={form.title}
          className="mb-5 h-40 w-full rounded-xl object-cover"
        />
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {[
          ["title", "Slide Title"],
          ["image", "Image URL"],
          ["buttonText", "Button Text"],
          ["buttonLink", "Button Link"],
          ["order", "Display Order"],
        ].map(([name, placeholder]) => (
          <input
            key={name}
            name={name}
            type={name === "order" ? "number" : "text"}
            value={form[name] ?? ""}
            onChange={handleChange}
            placeholder={placeholder}
            className="rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
          />
        ))}
      </div>

      <textarea
        name="description"
        value={form.description ?? ""}
        onChange={handleChange}
        placeholder="Slide Description"
        rows={3}
        className="mt-4 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#6425ff]"
      />

      <label className="mt-4 flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          name="isActive"
          checked={Boolean(form.isActive)}
          onChange={handleChange}
        />
        Slide is active
      </label>

      <button
        type="button"
        onClick={() =>
          onUpdate({
            ...form,
            order: Number(form.order),
          })
        }
        className="mt-5 flex items-center gap-2 rounded-xl bg-[#6425ff] px-5 py-3 font-medium text-white transition hover:bg-[#5018df]"
      >
        <FiSave />
        Save Changes
      </button>
    </div>
  );
}

export default HeroSlides;
