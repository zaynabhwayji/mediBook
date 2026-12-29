import {CalendarDays, Clock, Stethoscope, User, FileText,} from "lucide-react";

import StatusBadge from "./StatusBadge";

export default function AppointmentCard({appointment, role = "patient", onUpdate, updating,}) {
  const doctor = appointment.doctor;
  const patient = appointment.patient;

  const doctorName = doctor?.user?.name || "Doctor";
  const patientName = patient?.name || "Patient";
  const specialty = doctor?.specialty || "Specialty not available";

  // Available actions according to user role
  let actions = [];

  if (role === "patient" || role === "admin") {
    if (["pending", "confirmed"].includes(appointment.status)) {
      actions = ["cancelled"];
    }
  }

  if (role === "doctor") {
    if (appointment.status === "pending") {
      actions = ["confirmed", "rejected", "cancelled"];
    } else if (appointment.status === "confirmed") {
      actions = ["completed", "cancelled"];
    }
  }

  const actionStyles = {
    confirmed: "border-green-200 text-green-700 hover:bg-green-50",
    rejected: "border-red-200 text-red-700 hover:bg-red-50",
    completed: "border-blue-200 text-blue-700 hover:bg-blue-50",
    cancelled: "border-gray-200 text-gray-600 hover:bg-gray-50",
  };

  const actionLabels = {
    confirmed: "Confirm",
    rejected: "Reject",
    completed: "Complete",
    cancelled: "Cancel",
  };

  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">

      <div className="flex flex-col justify-between gap-5 sm:flex-row">

        {/* Appointment Information */}
        <div className="flex-1">

          <div className="flex flex-wrap items-center gap-3">

            <div>
              <h3 className="text-lg font-bold text-[#172B4D]">
                {role === "patient"
                  ? `Dr. ${doctorName}`
                  : role === "doctor"
                    ? patientName
                    : `${doctorName} - ${patientName}`}
              </h3>

              {doctor?.specialty && (
                <p className="mt-1 text-sm font-medium text-[#087F8C]">
                  {specialty}
                </p>
              )}

            </div>
            <StatusBadge status={appointment.status} />

          </div>

          <div className="mt-5 space-y-3">

            <p className="flex items-center gap-2 text-sm text-slate-600">
              <CalendarDays size={17} className="text-[#087F8C]" />
              {appointment.date || "Date unavailable"}
            </p>

            <p className="flex items-center gap-2 text-sm text-slate-600">
              <Clock size={17} className="text-[#087F8C]" />
              {appointment.startTime} - {appointment.endTime}
            </p>

            {role !== "patient" && (
              <p className="flex items-center gap-2 text-sm text-slate-600">
                <User size={17} className="text-[#087F8C]" />
                Patient: {patientName}
              </p>
            )}

            {role !== "doctor" && (
              <p className="flex items-center gap-2 text-sm text-slate-600">
                <Stethoscope size={17} className="text-[#087F8C]" />
                Doctor: Dr. {doctorName}
              </p>
            )}

            {appointment.reason && (
              <p className="text-sm text-slate-600">
                <span className="font-semibold">Reason:</span>{" "}
                {appointment.reason}
              </p>
            )}

            {appointment.notes && (
              <div className="rounded-xl bg-blue-50 p-3">
                <p className="flex items-center gap-2 text-sm font-semibold text-blue-800">
                  <FileText size={16} />
                  Doctor's Notes
                </p>

                <p className="mt-2 text-sm text-blue-700">
                  {appointment.notes}
                </p>
              </div>
            )}

          </div>
        </div>

        {/* Update Actions */}
        {actions.length > 0 && (
          <div className="flex flex-wrap items-start gap-2 sm:flex-col sm:items-end">

            {actions.map((status) => (
              <button
                key={status}
                onClick={() => onUpdate?.(appointment._id, status)}
                disabled={updating === appointment._id}
                className={`rounded-lg border px-4 py-2 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${actionStyles[status]}`}
              >
                {updating === appointment._id
                  ? "Updating..."
                  : actionLabels[status]}
              </button>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}