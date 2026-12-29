
import StatusBadge from "./StatusBadge";
import { CalendarDays } from "lucide-react";

export default function AppointmentTable({ appointments = [] }) {
  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

        <div className="overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="px-5 py-4 text-xs font-semibold text-slate-500">Patient</th>
                <th className="px-5 py-4 text-xs font-semibold text-slate-500">Date</th>
                <th className="px-5 py-4 text-xs font-semibold text-slate-500">Time</th>
                <th className="px-5 py-4 text-xs font-semibold text-slate-500">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {appointments.map((appointment) => (
                <tr key={appointment._id} className="hover:bg-slate-50/70">

                  <td className="px-5 py-4">
                    <p className="font-semibold text-sm text-[#172B4D]">
                      {appointment.patient?.name || "Unknown patient"}
                    </p>

                    <p className="text-xs text-slate-400 mt-1">
                      {appointment.patient?.email || "No email"}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {appointment.date}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {appointment.startTime} - {appointment.endTime}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={appointment.status} />
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3">
        {appointments.map((appointment) => (
          <div
            key={appointment._id}
            className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm"
          >
            <div className="flex justify-between items-start gap-3">
              <div>
                <h3 className="font-semibold text-[#172B4D]">
                  {appointment.patient?.name || "Unknown patient"}
                </h3>

                <p className="text-xs text-slate-500 mt-1">
                  {appointment.patient?.email || "No email"}
                </p>
              </div>

              <StatusBadge status={appointment.status} />
            </div>

            <div className="flex flex-wrap gap-3 mt-4 text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <CalendarDays size={15} />
                {appointment.date}
              </span>

              <span>
                {appointment.startTime} - {appointment.endTime}
              </span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
