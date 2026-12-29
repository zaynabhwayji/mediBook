
"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import { Users, Stethoscope, CalendarDays, Clock, ArrowUpRight, CalendarCheck, Plus, Trash2, } from "lucide-react";

import { getAdminStats, getDoctors, deleteDoctor, getAllUsers, } from "@/lib/api";

import { useDashboardUser } from "@/components/dashboard/DashboardLayout";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/StatCard";
import LoadingState from "@/components/dashboard/LoadingState";
import ErrorMessage from "@/components/dashboard/ErrorMessage";

export default function AdminDashboard() {

  const user = useDashboardUser();

  // Statistics
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Users and doctors
  const [users, setUsers] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [usersLoading, setUsersLoading] = useState(true);
  const [usersError, setUsersError] = useState("");

  // Actions feedback
  const [success, setSuccess] = useState("");
  const [deleting, setDeleting] = useState("");

  // Load statistics
  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getAdminStats();
      setStats(data);
    } catch (err) {
      setError(err.message || "Failed to load dashboard statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load users and doctors
  const loadUsers = useCallback(async () => {
    try {
      setUsersLoading(true);
      setUsersError("");

      const [usersData, doctorsData] = await Promise.all([
        getAllUsers(),
        getDoctors(),
      ]);

      setUsers(
        Array.isArray(usersData)
          ? usersData
          : usersData.users || []
      );

      setDoctors(doctorsData.doctors || []);
    } catch (err) {
      setUsersError(err.message || "Failed to load users.");
    } finally {
      setUsersLoading(false);
    }
  }, []);

  // Load data when the page opens
  useEffect(() => {
    loadStats();
    loadUsers();
  }, [loadStats, loadUsers]);

  // Find doctor profile using its user ID
  function findDoctorProfile(userId) {
    return doctors.find(
      (doctor) =>
        String(doctor.user?._id || doctor.user) === String(userId)
    );
  }

  // Delete doctor
  async function handleDeleteDoctor(doctorId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this doctor?"
    );

    if (!confirmed) return;

    try {
      setDeleting(doctorId);
      setUsersError("");
      setSuccess("");

      await deleteDoctor(doctorId);

      setSuccess("Doctor deleted successfully!");

      await Promise.all([loadUsers(), loadStats()]);
    } catch (err) {
      setUsersError(err.message || "Failed to delete doctor.");
    } finally {
      setDeleting("");
    }
  }

  return (
    <div className="bg-white/95 p-4 sm:p-6 lg:p-8 w-full max-w-9xl mx-auto">

      <DashboardHeader
        title="Admin Dashboard"
        description="Monitor your clinic and manage healthcare operations."
        user={user}
      />

      {/* Statistics */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-6 bg-[#087F8C] rounded-full" />

          <h2 className="text-lg font-bold text-[#172B4D]">
            Overview
          </h2>
        </div>

        {loading ? (
          <LoadingState message="Loading clinic statistics..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadStats} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            <StatCard
              title="Total Patients"
              value={stats?.totalPatients}
              icon={Users}
              color="teal"
            />

            <StatCard
              title="Total Doctors"
              value={stats?.totalDoctors}
              icon={Stethoscope}
              color="green"
            />

            <StatCard
              title="Total Appointments"
              value={stats?.totalAppointments}
              icon={CalendarDays}
              color="blue"
            />

            <StatCard
              status="pending"
              value={stats?.pendingAppointments}
            />

          </div>
        )}
      </section>

      {/* Appointment Management */}
      <section className="mb-10">
        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-6 bg-[#087F8C] rounded-full" />

          <h2 className="text-lg font-bold text-[#172B4D]">
            Appointment Management
          </h2>
        </div>

        <div className="max-w-md">
          <Link
            href="/appointments"
            className="group block bg-white border border-slate-100 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center justify-between mb-5">
              <div className="w-12 h-12 bg-[#D9F3ED] rounded-xl flex items-center justify-center">
                <CalendarCheck
                  size={23}
                  className="text-[#087F8C]"
                />
              </div>

              <ArrowUpRight
                size={20}
                className="text-slate-300 group-hover:text-[#087F8C] transition-colors"
              />
            </div>

            <h3 className="font-bold text-[#172B4D] mb-2">
              Appointments
            </h3>

            <p className="text-sm text-slate-500">
              View and manage appointments.
            </p>
          </Link>
        </div>
      </section>

      {/* User Management */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2">
            <div className="w-1 h-6 bg-[#087F8C] rounded-full" />

            <h2 className="text-lg font-bold text-[#172B4D]">
              User Management
            </h2>
          </div>

          <Link
            href="/admin/doctors/create"
            className="flex items-center justify-center gap-2 bg-[#087F8C] hover:bg-[#066b75] text-white px-5 py-3 rounded-xl font-semibold transition"
          >
            <Plus size={18} />
            Add Doctor
          </Link>
        </div>

        {success && (
          <div className="mb-4 p-3 rounded-xl bg-green-50 text-green-700 text-sm">
            {success}
          </div>
        )}

        {usersError && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 text-red-600 text-sm">
            {usersError}
          </div>
        )}

        {usersLoading ? (
          <LoadingState message="Loading users..." />
        ) : usersError && users.length === 0 ? (
          <ErrorMessage message={usersError} onRetry={loadUsers} />
        ) : users.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-2xl text-slate-500">
            No users found.
          </div>
        ) : (
          <div className="overflow-x-auto bg-white border border-slate-100 rounded-2xl shadow-sm">
            <table className="w-full text-left">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Name
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Email
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Role
                  </th>

                  <th className="px-6 py-4 text-sm font-semibold text-slate-600">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {users.map((item) => {
                  const doctorProfile =
                    item.role === "doctor"
                      ? findDoctorProfile(item._id)
                      : null;

                  return (
                    <tr
                      key={item._id}
                      className="hover:bg-slate-50 transition"
                    >
                      <td className="px-6 py-4 text-sm font-medium text-[#172B4D]">
                        {item.name}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {item.email}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${item.role === "doctor"
                            ? "bg-teal-50 text-teal-700"
                            : item.role === "admin"
                              ? "bg-purple-50 text-purple-700"
                              : "bg-blue-50 text-blue-700"
                            }`}
                        >
                          {item.role}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        {item.role === "doctor" && doctorProfile ? (
                          <button
                            onClick={() =>
                              handleDeleteDoctor(doctorProfile._id)
                            }
                            disabled={deleting === doctorProfile._id}
                            className="flex items-center gap-2 text-red-500 hover:text-red-700 disabled:opacity-50 text-sm font-medium"
                          >
                            <Trash2 size={16} />

                            {deleting === doctorProfile._id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        ) : (
                          <span className="text-slate-400 text-sm">
                            —
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
