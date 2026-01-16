"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import toast, { Toaster } from "react-hot-toast";
import Link from "next/link";

const AddItem = () => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    image: "",
    category: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const session = Cookies.get("user-session");
    if (!session) {
      toast.error("Please login to add items");
      router.push("/login");
      return;
    } else {
      setIsAuthenticated(true);
      setIsLoading(false);
    }
  }, [router]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
    const response = await fetch("http://localhost:5000/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...formData,
        price: parseFloat(formData.price),
      }),
    });


      if (!response.ok) throw new Error("Failed to add item");

      toast.success("Item added successfully!");

      setFormData({
        name: "",
        description: "",
        price: "",
        image: "",
        category: "",
      });

      setTimeout(() => router.push("/items"), 1200);
    } catch {
      toast.error("Failed to add item. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) return null;

  return (
    <section className="min-h-screen bg-gray-50 py-16">
      <Toaster position="top-right" />

      <div className="max-w-3xl mx-auto px-6">
        <Link
          href="/items"
          className="inline-block mb-10 text-sm font-semibold text-gray-600 hover:text-black transition"
        >
          ← Back to Items
        </Link>

        <h1 className="text-4xl font-extrabold text-gray-900 mb-10">
          Add New Item
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white border rounded-2xl shadow-lg p-8 space-y-6"
        >
          {/* Name */}
          <Field label="Item Name *">
            <input
              type="text"
              name="name"
              placeholder="Enter item name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </Field>

          {/* Description */}
          <Field label="Description *">
            <textarea
              name="description"
              placeholder="Enter item description"
              value={formData.description}
              onChange={handleChange}
              required
              rows={4}
              className="w-full border rounded-lg px-4 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-black"
            />
          </Field>

          {/* Price */}
          <Field label="Price *">
            <input
              type="number"
              name="price"
              placeholder="0.00"
              value={formData.price}
              onChange={handleChange}
              required
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
          </Field>

          {/* Image */}
          <Field label="Image URL">
            <input
              type="url"
              name="image"
              placeholder="https://example.com/image.jpg"
              value={formData.image}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-black"
            />
            <p className="text-sm text-gray-500 mt-1">
              Leave empty for default image
            </p>
          </Field>

          {/* Category */}
          <Field label="Category">
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-black"
            >
              <option value="">Select category</option>
              <option>Furniture</option>
              <option>Electronics</option>
              <option>Decor</option>
              <option>Kitchen</option>
              <option>Other</option>
            </select>
          </Field>

          {/* Actions */}
          <div className="pt-6 flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-3 rounded-lg bg-black text-white font-semibold hover:bg-gray-800 transition disabled:opacity-50"
            >
              {isSubmitting ? "Adding..." : "Add Item"}
            </button>

            <Link
              href="/items"
              className="flex-1 py-3 rounded-lg border border-gray-300 text-center font-semibold text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};

const Field = ({ label, children }) => (
  <div>
    <label className="block mb-2 text-sm font-semibold text-gray-700">
      {label}
    </label>
    {children}
  </div>
);

export default AddItem;
