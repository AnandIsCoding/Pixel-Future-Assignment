'use client';
import { useState, useEffect, use } from "react";
import { getOrderById, updateOrder } from "../new/action";

interface OrderDetailProps {
  params: Promise<{ id: string }>;
}

export default function OrderDetail({ params }: OrderDetailProps) {
  const { id: orderId } = use(params);

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);

  const [draft, setDraft] = useState<any>(null); // store editable draft

  useEffect(() => {
    async function fetchOrder() {
      const result = await getOrderById(orderId);
      if (result.success) {
        setOrder(result.order);
        setDraft(result.order); // initialize draft
      } else {
        setError(result.error || "Something went wrong");
      }
      setLoading(false);
    }

    fetchOrder();
  }, [orderId]);
  // show a loading text
  if (loading)
    return <p className="text-center text-white mt-10 animate-pulse">Loading...</p>;
// error message
  if (error)
    return <p className="text-center text-red-500 mt-10 font-semibold">{error}</p>;
// handle save function
  const handleSave = async () => {
    setSaving(true);
    const result = await updateOrder(orderId, {
      title: draft.title,
      description: draft.description,
      priority: draft.priority,
      status: draft.status,
      assignedToId: draft.assignedTo?.id || null
    });

    if (result.success) {
      setOrder(draft);
      setIsEditing(false);
      alert("Order updated successfully!");
    } else {
      alert(result.error || "Failed to update order");
    }
    setSaving(false);
  };

  // handle cancel to make false isEditing
  const handleCancel = () => {
    setDraft(order); // revert changes
    setIsEditing(false);
  };

  return (
    <div className="max-w-lg mx-auto  p-6 bg-gray-900 rounded-2xl shadow-xl mt-2 border border-gray-700">
      <h1 className="text-center text-2xl py-2 font-semibold text-black rounded-md bg-white my-2">
        Details ✨
      </h1>

      <div className="space-y-3">
        <div>
          <label className="text-white font-semibold">Title:</label>
          <input
            className="input mt-1 outline-none"
            value={draft.title}
            readOnly={!isEditing}
            onChange={(e) => setDraft({ ...draft, title: e.target.value })}
          />
        </div>

        <div>
          <label className="text-white font-semibold">Description:</label>
          <textarea
            className="input outline-none mt-1"
            value={draft.description}
            readOnly={!isEditing}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
          />
        </div>

        <div>
          <label className="text-white font-semibold">Priority:</label>
          <select
            className="input mt-1 outline-none"
            value={draft.priority}
            disabled={!isEditing}
            onChange={(e) => setDraft({ ...draft, priority: e.target.value })}
          >
            <option value="LOW">LOW</option>
            <option value="MED">MED</option>
            <option value="HIGH">HIGH</option>
          </select>
        </div>

        <div>
          <label className="text-white font-semibold">Status:</label>
          <select
            className="input mt-1 outline-none"
            value={draft.status}
            disabled={!isEditing}
            onChange={(e) => setDraft({ ...draft, status: e.target.value })}
          >
            <option value="OPEN">OPEN</option>
            <option value="IN_PROGRESS">IN_PROGRESS</option>
            <option value="DONE">DONE</option>
          </select>
        </div>
      </div>

      {!isEditing ? (
        <button
          className="py-2 rounded-md w-full mt-4 bg-blue-600 text-white cursor-pointer"
          onClick={() => setIsEditing(true)}
        >
          Edit
        </button>
      ) : (
        <div className="flex gap-3 mt-4">
          <button
            className="bg-white py-2 rounded-md text-black flex-1 cursor-pointer"
            onClick={handleSave}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </button>
          <button
            className="bg-red-600 py-2 rounded-md cursor-pointer text-white flex-1"
            onClick={handleCancel}
            disabled={saving}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}
