"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { Loader2, CalendarCheck, ClipboardList, XCircle, CheckCircle, RefreshCw } from "lucide-react";

import { getMe, getMyAppointments, getAllAppointments, updateAppointmentStatus } from "@/lib/api";

import AppointmentCard from "@/components/dashboard/AppointmentCard";

import { useRouter } from "next/navigation";

export default function AppointmentsPage() {
    const [user, setUser] = useState(null);
    const [appointments, setAppointments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [updating, setUpdating] = useState(null);
    const router = useRouter();

    // Fetch appointments
    async function fetchAppointments() {
        try {
            setLoading(true);
            setError("");

            const userData = await getMe();
            const currentUser = userData.user || userData;

            setUser(currentUser);

            let data;

            if (currentUser.role === "admin") {
                data = await getAllAppointments();
            } else {
                data = await getMyAppointments();
            }

            const list = Array.isArray(data)
                ? data
                : data.appointments || [];

            setAppointments(list);

        } catch (err) {
            if (err.status === 401 || err.response?.status === 401) {
                router.push("/login");
                return;
            }
                setError(err.message || "Failed to load appointments.");
            } finally {
                setLoading(false);
            }
        }

        useEffect(() => {
            fetchAppointments();
        }, []);

        // Update appointment status
        async function handleUpdate(id, status) {
            const actionLabels = {
                confirmed: "confirm",
                rejected: "reject",
                completed: "complete",
                cancelled: "cancel",
            };

            const confirmed = window.confirm(
                `Are you sure you want to ${actionLabels[status]} this appointment?`
            );

            if (!confirmed) return;

            try {
                setUpdating(id);
                setError("");
                setSuccess("");

                const data = await updateAppointmentStatus(id, status);

                // Update appointment locally
                if (data.appointment) {
                    setAppointments((prev) =>
                        prev.map((appointment) =>
                            appointment._id === id
                                ? data.appointment
                                : appointment
                        )
                    );
                }

                setSuccess(
                    data.message || "Appointment updated successfully."
                );

                // Refresh appointments from backend
                const refreshedData =
                    user?.role === "admin"
                        ? await getAllAppointments()
                        : await getMyAppointments();

                const refreshedList = Array.isArray(refreshedData)
                    ? refreshedData
                    : refreshedData.appointments || [];

                setAppointments(refreshedList);

            } catch (err) {
                setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Failed to update appointment."
                );
            } finally {
                setUpdating(null);
            }
        }

        return (
            <main className="min-h-screen bg-[#F8FAFC] px-4 py-10">

                <div className="mx-auto max-w-6xl">

                    {/* Header */}
                    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                        <div className="flex items-center gap-3">

                            <div className="rounded-xl bg-[#D9F3ED] p-3 text-[#087F8C]">
                                <ClipboardList size={25} />
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-[#172B4D]">
                                    Appointments
                                </h1>

                                <p className="mt-1 text-sm text-gray-500">
                                    Manage and track your appointments.
                                </p>
                            </div>

                        </div>

                        <button
                            onClick={fetchAppointments}
                            disabled={loading}
                            className="flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-50"
                        >
                            <RefreshCw
                                size={16}
                                className={loading ? "animate-spin" : ""}
                            />
                            Refresh
                        </button>

                    </div>

                    {/* Welcome */}
                    {user && (
                        <p className="mb-6 text-sm text-gray-600">
                            Welcome,{" "}
                            <span className="font-semibold text-[#172B4D]">
                                {user.name}
                            </span>
                        </p>
                    )}

                    {/* Error */}
                    {error && (
                        <div className="mb-6 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
                            <XCircle size={18} />
                            {error}
                        </div>
                    )}

                    {/* Success */}
                    {success && (
                        <div className="mb-6 flex items-center gap-2 rounded-xl bg-green-50 p-4 text-sm text-green-700">
                            <CheckCircle size={18} />
                            {success}
                        </div>
                    )}

                    {/* Loading */}
                    {loading ? (

                        <div className="flex min-h-[40vh] items-center justify-center">
                            <Loader2
                                size={32}
                                className="animate-spin text-[#087F8C]"
                            />
                        </div>

                    ) : appointments.length === 0 ? (

                        /* Empty State */
                        <div className="rounded-2xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm">

                            <CalendarCheck
                                size={45}
                                className="mx-auto text-[#39A98A]"
                            />

                            <h2 className="mt-4 text-lg font-bold text-[#172B4D]">
                                No appointments yet
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                Your appointments will appear here.
                            </p>

                            {user?.role === "patient" && (
                                <Link
                                    href="/#search"
                                    className="mt-6 inline-block rounded-xl bg-[#087F8C] px-5 py-3 text-sm font-semibold text-white hover:bg-[#066b76]"
                                >
                                    Find a Doctor
                                </Link>
                            )}

                        </div>

                    ) : (

                        /* Appointment List */
                        <div className="space-y-4">

                            <div className="flex items-center justify-between">
                                <h2 className="font-bold text-[#172B4D]">
                                    {user?.role === "admin"
                                        ? "All Appointments"
                                        : "My Appointments"}
                                </h2>

                                <span className="text-sm text-gray-500">
                                    {appointments.length} appointments
                                </span>
                            </div>

                            {appointments.map((appointment) => (
                                <AppointmentCard
                                    key={appointment._id}
                                    appointment={appointment}
                                    role={user?.role}
                                    onUpdate={handleUpdate}
                                    updating={updating}
                                />
                            ))}

                        </div>

                    )}

                </div>

            </main>
        );
    }