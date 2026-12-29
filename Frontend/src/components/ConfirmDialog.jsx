import { useEffect, useState } from "react";
import { Loader2, Trash2 } from "lucide-react";

export default function ConfirmDialog({ title, onConfirm, onCancel }) {
  const [busy, setBusy] = useState(false);

  // close with the Escape key
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  const confirm = async () => {
    setBusy(true);
    await onConfirm();
  };

  return (
    <div onClick={onCancel} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-label="Delete task" onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm animate-fade rounded-3xl bg-white p-6 text-center shadow-2xl">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
          <Trash2 size={30} />
        </div>
        <h2 className="mt-4 text-xl font-bold">Delete task?</h2>
        <p className="mt-2 break-words text-gray-500">
          "<span className="font-semibold text-gray-900">{title}</span>" will be permanently removed.
        </p>
        <div className="mt-6 flex gap-3">
          <button autoFocus onClick={onCancel} className="flex-1 cursor-pointer rounded-xl bg-gray-200 py-3 font-semibold transition hover:bg-gray-300">
            Cancel
          </button>
          <button onClick={confirm} disabled={busy} className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-60">
            {busy && <Loader2 size={18} className="animate-spin" />}
            {busy ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}