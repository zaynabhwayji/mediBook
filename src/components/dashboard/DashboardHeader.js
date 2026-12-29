
import { CalendarDays } from "lucide-react";

export default function DashboardHeader({
  title,
  description,
  user,
}) {
  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">

      <div>
        <p className="text-sm font-medium text-[#087F8C] mb-2">
          Welcome back, {firstName}!
        </p>

        <h1 className="text-2xl sm:text-3xl font-bold text-[#172B4D]">
          {title}
        </h1>

        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          {description}
        </p>
      </div>

      <div className="flex items-center gap-3 bg-white border border-slate-100 rounded-xl px-4 py-3 shadow-sm w-fit">
        <div className="bg-[#D9F3ED] p-2 rounded-lg">
          <CalendarDays className="text-[#087F8C]" size={21} />
        </div>

        <div>
          <p className="text-xs text-slate-400">
            MediBook
          </p>
          <p className="text-sm font-semibold text-[#172B4D]">
            Healthcare Dashboard
          </p>
        </div>
      </div>

    </header>
  );
}
