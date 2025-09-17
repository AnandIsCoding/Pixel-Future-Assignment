"use client";
import { useRouter } from "next/navigation";
import { createOrder } from "./action";
import { useState } from "react";

export default function OrderForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = {
      title: formData.get("title") as string,
      description: formData.get("description") as string,
      priority: formData.get("priority") as "LOW" | "MED" | "HIGH",
    };

    const result = await createOrder(data);

    setLoading(false);

    if (result.success) {
      alert(result.message); // Can replace with toast later
      router.push("/orders");
    } else {
      alert(result.error || "Something went wrong");
    }
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      className="max-w-md mx-auto p-6  rounded-xl shadow-md space-y-4"
    >
      <h2 className="text-2xl font-bold text-white">Create New Order</h2>

      <div>
        <label className="block text-sm font-medium text-white mb-1">Title</label>
        <input
          name="title"
          placeholder="Enter order title"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-1">Description</label>
        <textarea
          name="description"
          placeholder="Enter order description"
          required
          rows={4}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-white mb-1">Priority</label>
        <select
          name="priority"
          required
          className="w-full px-4 py-2 border border-gray-300 bg-black rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="LOW">Low</option>
          <option value="MED">Medium</option>
          <option value="HIGH">High</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full cursor-pointer py-2 px-4 font-semibold rounded-md text-white  ${
          loading ? "bg-blue-300 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
        }`}
      >
        {loading ? "Creating..." : "Create Order"}
      </button>
    </form>
  );
}
