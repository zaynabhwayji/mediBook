import { LoaderCircle } from "lucide-react";

export default function LoadingState({
  message = "Verifying your account...",
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-white"
      role="status"
      aria-live="polite"
    >
      <LoaderCircle
        size={42}
        strokeWidth={2.5}
        className="animate-spin text-[#087F8C]"
      />

      <p className="text-sm font-medium text-slate-500">
        {message}
      </p>
    </div>
  );
}
