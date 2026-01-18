"use client";

import { addItem } from "../lib/api";

export default function AddItem() {
  async function handleSubmit(e) {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      description: e.target.description.value,
      price: e.target.price.value,
      image: e.target.image.value,
    };

    await addItem(formData);
    alert("Item added successfully!");
    e.target.reset();
  }

  return (
    <div className="container mx-auto py-10 px-4">
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto bg-white shadow-md rounded px-8 py-6 space-y-4"
      >
        <h2 className="text-2xl font-bold text-center">Add New Item</h2>
        <input
          name="name"
          placeholder="Item Name"
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="description"
          placeholder="Description"
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="price"
          type="number"
          placeholder="Price"
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          name="image"
          placeholder="Image URL"
          required
          className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Add Item
        </button>
      </form>
    </div>
  );
}
