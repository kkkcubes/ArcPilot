import { Trash2 } from "lucide-react";

function DeleteButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-white px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
    >
      <Trash2 size={16} />
      Delete
    </button>
  );
}

export default DeleteButton;