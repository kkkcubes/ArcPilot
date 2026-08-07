import { X } from "lucide-react";
import BillForm from "../form/BillForm";

function BillDialog({
  open,
  onClose,
  onSubmit,
  bill = null,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-xl rounded-3xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 p-6">
          <div>
            <h2 className="text-2xl font-bold">
              {bill ? "Edit Bill" : "Add New Bill"}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {bill
                ? "Update your existing bill."
                : "Create a recurring or one-time bill."}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 transition hover:bg-slate-100"
          >
            <X size={22} />
          </button>
        </div>

        <div className="p-6">
          <BillForm
            defaultValues={bill ?? undefined}
            onSubmit={onSubmit}
          />
        </div>
      </div>
    </div>
  );
}

export default BillDialog;