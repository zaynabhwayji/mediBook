"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { getDoctorStats } from "@/lib/api";

import { useDashboardUser } from "@/components/dashboard/DashboardLayout";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/StatCard";
import AppointmentTable from "@/components/dashboard/AppointmentTable";
import LoadingState from "@/components/dashboard/LoadingState";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorMessage from "@/components/dashboard/ErrorMessage";

export default function DoctorDashboard() {

  const user = useDashboardUser();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getDoctorStats();
      setStats(data);

    } catch (err) {
      setError(err.message || "Failed to load doctor statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const counts = stats?.appointmentCounts;

  const todayAppointments = stats?.todayAppointments || [];

  return (
    <div className="bg-white/95 p-4 sm:p-6 lg:p-8 w-full max-w-9xl mx-auto">

      <DashboardHeader
        title="Doctor Dashboard"
        description="Manage your appointments and patient consultations."
        user={user}
      />

      {/* Appointment Statistics */}
      <section className="mb-10">

        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-6 bg-[#087F8C] rounded-full" />

          <h2 className="text-lg font-bold text-[#172B4D]">
            Appointment Overview
          </h2>
        </div>

        {loading ? (
          <LoadingState message="Loading appointment statistics..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadStats} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">

            <StatCard status="pending" value={counts?.pending} />

            <StatCard status="confirmed" value={counts?.confirmed} />

            <StatCard status="rejected" value={counts?.rejected} />

            <StatCard status="cancelled" value={counts?.cancelled} />

            <StatCard status="completed" value={counts?.completed} />

          </div>
        )}
      </section>

      {/* Today's Appointments */}
      <section>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

          <div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-[#087F8C] rounded-full" />

              <h2 className="text-lg font-bold text-[#172B4D]">
                Today's Appointments
              </h2>
            </div>

            <p className="text-sm text-slate-500 mt-2">
              Your scheduled patient consultations.
            </p>
          </div>

          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087F8C] hover:text-[#39A98A]"
          >
            All Appointments
            <ArrowRight size={17} />
          </Link>

        </div>

        {loading ? (
          <LoadingState message="Loading today's appointments..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadStats} />
        ) : todayAppointments.length === 0 ? (
          <EmptyState
            title="No appointments today"
            description="You don't have any scheduled appointments for today."
          />
        ) : (
          <AppointmentTable appointments={todayAppointments} />
        )}

      </section>

    </div>
  );
}
