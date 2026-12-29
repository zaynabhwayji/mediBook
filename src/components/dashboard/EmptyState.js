
import { CalendarX } from "lucide-react";

export default function EmptyState({
  title,
  description,
  action,
}) {
  return (
    <div className="bg-white border border-dashed border-slate-200 rounded-2xl p-8 text-center">

      <div className="w-14 h-14 bg-[#D9F3ED] rounded-2xl flex items-center justify-center mx-auto mb-4">
        <CalendarX size={27} className="text-[#087F8C]" />
      </div>

      <h3 className="text-lg font-semibold text-[#172B4D]">
        {title}
      </h3>

      <p className="text-sm text-slate-500 mt-2 max-w-md mx-auto">
        {description}
      </p>

      {action && (
        <div className="mt-5">
          {action}
        </div>
      )}

    </div>
  );
}
