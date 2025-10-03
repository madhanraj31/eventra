"use client"

import { Modal95 } from "./modal-95"

export function ConfirmModal({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onClose,
}: {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  cancelLabel?: string
  onConfirm: () => void
  onClose: () => void
}) {
  return (
    <Modal95 open={open} onClose={onClose} ariaLabel={title}>
      <div className="max-w-2xl mx-auto">
        <h2 className="text-xl font-semibold">{title}</h2>
        <p className="opacity-80 mt-2">{message}</p>
        <div className="mt-6 flex items-center gap-3">
          <button className="px-4 py-2 rounded-md neon-green" onClick={onConfirm}>
            {confirmLabel}
          </button>
          <button className="px-4 py-2 rounded-md bg-[oklch(0.25_0.02_165)]" onClick={onClose}>
            {cancelLabel}
          </button>
        </div>
      </div>
    </Modal95>
  )
}
