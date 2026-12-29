"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

import { CalendarDays, History, ArrowRight, Stethoscope, } from "lucide-react";

import { getPatientStats } from "@/lib/api";

import { useDashboardUser } from "@/components/dashboard/DashboardLayout";

import DashboardHeader from "@/components/dashboard/DashboardHeader";
import StatCard from "@/components/StatCard";
import AppointmentCard from "@/components/dashboard/AppointmentCard";
import LoadingState from "@/components/dashboard/LoadingState";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorMessage from "@/components/dashboard/ErrorMessage";

export default function PatientDashboard() {
  const user = useDashboardUser();

  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadStats = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPatientStats();
      setStats(data);

    } catch (err) {
      setError(err.message || "Failed to load patient statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const upcomingAppointments = stats?.upcomingAppointments || [];
  const historyAppointments = stats?.historyAppointments || [];

  return (
    <div className="bg-white/95 p-4 sm:p-6 lg:p-8 w-full max-w-9xl mx-auto">

      <DashboardHeader
        title="Patient Dashboard"
        description="Keep track of your appointments and healthcare journey."
        user={user}
      />


      {/* Statistics */}
      <section className="mb-10">

        <div className="flex items-center gap-2 mb-5">
          <div className="w-1 h-6 bg-[#087F8C] rounded-full" />

          <h2 className="text-lg font-bold text-[#172B4D]">
            My Overview
          </h2>
        </div>

        {loading ? (
          <LoadingState message="Loading your statistics..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadStats} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-2xl">

            <StatCard
              title="Upcoming Appointments"
              value={stats?.upcomingCount ?? 0}
              icon={CalendarDays}
              color="teal"
              description="Your scheduled appointments"
            />

            <StatCard
              title="Appointment History"
              value={stats?.historyCount ?? 0}
              icon={History}
              color="blue"
              description="Your previous appointments"
            />

          </div>
        )}

      </section>

      {/* Upcoming Appointments */}
      <section className="mb-10">

        <div className="flex items-center justify-between gap-3 mb-5">

          <div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-6 bg-[#087F8C] rounded-full" />

              <h2 className="text-lg font-bold text-[#172B4D]">
                Upcoming Appointments
              </h2>
            </div>

            <p className="text-sm text-slate-500 mt-2">
              Your scheduled doctor visits.
            </p>
          </div>

          <Link
            href="/appointments"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087F8C] hover:text-[#39A98A]"
          >
            View All
            <ArrowRight size={17} />
          </Link>

        </div>

        {loading ? (
          <LoadingState />
        ) : error ? (
          <ErrorMessage message={error} onRetry={loadStats} />
        ) : upcomingAppointments.length === 0 ? (
          <EmptyState
            title="No upcoming appointments"
            description="You don't have any upcoming appointments. Find a doctor and schedule your next visit."
            action={
              <Link
                href="/#search"
                className="inline-flex items-center gap-2 bg-[#087F8C] hover:bg-[#066873] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors"
              >
                <Stethoscope size={17} />
                Find a Doctor
              </Link>
            }
          />
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">

            {upcomingAppointments.map((appointment) => (
              <AppointmentCard
                key={appointment._id}
                appointment={appointment}
  
              />
            ))}

          </div>
        )}

      </section>

    </div>
  );
}
