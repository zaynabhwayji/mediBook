import {
  Clock,
  CheckCircle,
  XCircle,
  Ban,
  CheckCheck,
} from "lucide-react";

export const statusStyles = {
  pending: {
    label: "Pending Appointments",
    className: "bg-amber-50 text-amber-700",
    icon: Clock,
    color: "orange",
  },
  confirmed: {
    label: "Confirmed Appointments",
    className: "bg-emerald-50 text-emerald-700",
    icon: CheckCircle,
    color: "green",
  },
  rejected: {
    label: "Rejected Appointments",
    className: "bg-red-50 text-red-700",
    icon: XCircle,
    color: "red",
  },
  cancelled: {
    label: "Cancelled Appointments",
    className: "bg-slate-100 text-slate-600",
    icon: Ban,
    color: "purple",
  },
  completed: {
    label: "Completed Appointments",
    className: "bg-teal-50 text-teal-700",
    icon: CheckCheck,
    color: "teal",
  },
};

export default function StatusBadge({ status }) {
  const config = statusStyles[status?.toLowerCase()] || {
    label: status || "Unknown",
    className: "bg-slate-100 text-slate-600",
    icon: Clock,
  };

  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${config.className}`}
    >
      <Icon size={14} />
      {config.label}
    </span>
  );
}