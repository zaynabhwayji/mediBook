"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, UserPlus } from "lucide-react";

import { createDoctor } from "@/lib/api";
import { useDashboardUser } from "@/components/dashboard/DashboardLayout";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

const weekDays = [
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
  { label: "Sun", value: 7 },
];

const initialForm = {
  name: "",
  email: "",
  password: "",
  specialty: "",
  bio: "",
  workingDays: [],
  startTime: "09:00",
  endTime: "17:00",
  slotDuration: 30,
};

export default function CreateDoctorPage() {
  const router = useRouter();
  const user = useDashboardUser();

  const [form, setForm] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // Handle form input changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Handle working days
  function handleWorkingDay(day) {
    setForm((prev) => ({
      ...prev,
      workingDays: prev.workingDays.includes(day)
        ? prev.workingDays.filter((item) => item !== day)
        : [...prev.workingDays, day],
    }));
  }

  // Create doctor
  async function handleCreateDoctor(e) {
    e.preventDefault();

    setError("");
    setSuccess(false);

    if (form.workingDays.length === 0) {
      setError("Please select at least one working day.");
      return;
    }

    if (form.startTime >= form.endTime) {
      setError("End time must be after start time.");
      return;
    }

    try {
      setSubmitting(true);

      await createDoctor({
        ...form,
        slotDuration: Number(form.slotDuration),
      });

      setSuccess(true);
      setForm(initialForm);
    } catch (err) {
      setError(err.message || "Failed to create doctor.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white/95 p-4 sm:p-6 lg:p-8 w-full max-w-9xl mx-auto">

      <DashboardHeader
        title="Create Doctor"
        description="Add a new doctor and configure their working schedule."
        user={user}
      />

      <div className="max-w-3xl mx-auto mt-8">

        {/* Back to Dashboard */}
        <Link
          href="/admin"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-[#087F8C] transition mb-6"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </Link>

        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">

          {/* Form Header */}
          <div className="p-6 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#D9F3ED] rounded-xl flex items-center justify-center">
                <UserPlus size={23} className="text-[#087F8C]" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#172B4D]">
                  Doctor Information
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Enter the doctor's account and schedule details.
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleCreateDoctor} className="p-6 space-y-6">

            {/* Success Message */}
            {success && (
              <div className="p-3 rounded-xl bg-green-50 text-green-700 text-sm">
                Doctor created successfully!
                <Link
                  href="/admin"
                  className="font-semibold underline ml-1"
                >
                  Back to Dashboard
                </Link>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* Personal Information */}
            <div>
              <h3 className="text-base font-bold text-[#172B4D] mb-4">
                Personal Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                    placeholder="Doctor name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                    placeholder="doctor@example.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                    placeholder="Enter password"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Specialty
                  </label>

                  <input
                    type="text"
                    name="specialty"
                    value={form.specialty}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                    placeholder="e.g. Cardiology"
                  />
                </div>

              </div>
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Bio
              </label>

              <textarea
                name="bio"
                value={form.bio}
                onChange={handleChange}
                rows={3}
                className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                placeholder="Short description about the doctor"
              />
            </div>

            {/* Working Days */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Working Days
              </label>

              <div className="flex flex-wrap gap-2">
                {weekDays.map((day) => (
                  <button
                    key={day.value}
                    type="button"
                    onClick={() => handleWorkingDay(day.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                      form.workingDays.includes(day.value)
                        ? "bg-[#087F8C] text-white"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div>
              <h3 className="text-base font-bold text-[#172B4D] mb-4">
                Working Schedule
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Start Time
                  </label>

                  <input
                    type="time"
                    name="startTime"
                    value={form.startTime}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    End Time
                  </label>

                  <input
                    type="time"
                    name="endTime"
                    value={form.endTime}
                    onChange={handleChange}
                    required
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Slot Duration
                  </label>

                  <select
                    name="slotDuration"
                    value={form.slotDuration}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-3 py-3 outline-none focus:border-[#087F8C] text-gray-700"
                  >
                    <option value={15}>15 minutes</option>
                    <option value={30}>30 minutes</option>
                    <option value={45}>45 minutes</option>
                    <option value={60}>60 minutes</option>
                  </select>
                </div>

              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-5 border-t border-slate-100">

              <Link
                href="/admin"
                className="text-center px-5 py-3 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={submitting}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#087F8C] hover:bg-[#066b75] text-white font-semibold disabled:opacity-50 transition"
              >
                <UserPlus size={17} />
                {submitting ? "Creating..." : "Create Doctor"}
              </button>

            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
