import { AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

function ConfirmDialog({
  open,
  title,
  message,
  confirmText = "Delete",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{
              scale: 0.95,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.95,
              opacity: 0,
            }}
            transition={{
              duration: 0.2,
            }}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-red-100 p-3">
                <AlertTriangle
                  size={24}
                  className="text-red-600"
                />
              </div>

              <div>
                <h2 className="text-xl font-semibold">
                  {title}
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {message}
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button
                type="button"
                onClick={onCancel}
                className="rounded-xl border border-slate-200 px-5 py-2 font-medium hover:bg-slate-50"
              >
                {cancelText}
              </button>

              <button
                type="button"
                onClick={onConfirm}
                className="rounded-xl bg-red-600 px-5 py-2 font-medium text-white hover:bg-red-700"
              >
                {confirmText}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ConfirmDialog;