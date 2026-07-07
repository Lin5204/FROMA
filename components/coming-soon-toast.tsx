"use client";

type ComingSoonToastProps = {
  message: string;
  onClose: () => void;
};

export function ComingSoonToast({ message, onClose }: ComingSoonToastProps) {
  return (
    <div className="fixed right-4 top-24 z-50 flex items-center gap-4 border border-black bg-white px-5 py-4 text-sm text-black shadow-[0_18px_60px_rgba(0,0,0,0.12)]">
      <span>{message}</span>
      <button
        type="button"
        onClick={onClose}
        className="text-xs uppercase tracking-[0.18em] text-[#666666]"
      >
        Close
      </button>
    </div>
  );
}
