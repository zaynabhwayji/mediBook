
import { statusStyles } from "@/components/dashboard/StatusBadge";

export default function StatCard({
  title,
  value,
  icon: Icon,
  color = "teal",
  description,
  status,
}) {
  const colors = {
    teal: "bg-[#D9F3ED] text-[#087F8C]",
    green: "bg-emerald-50 text-[#39A98A]",
    blue: "bg-blue-50 text-blue-600",
    orange: "bg-orange-50 text-orange-600",
    red: "bg-red-50 text-red-600",
    purple: "bg-purple-50 text-purple-600",
  };

  const statusConfig = status ? statusStyles[status] : null;

  const cardTitle = statusConfig?.label || title;
  const CardIcon = statusConfig?.icon || Icon;
  const cardColor = statusConfig?.color || color;

  return (
    <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-5">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {cardTitle}
          </p>
        </div>

        <div
          className={`p-3 rounded-xl ${
            colors[cardColor] || colors.teal
          }`}
        >
          {CardIcon && <CardIcon size={22} />}
        </div>
      </div>

      <h3 className="text-3xl font-bold text-[#172B4D]">
        {value ?? 0}
      </h3>

      {description && (
        <p className="text-xs text-slate-400 mt-2">
          {description}
        </p>
      )}
    </div>
  );
}
