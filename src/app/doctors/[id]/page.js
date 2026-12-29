"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CalendarDays, Clock, Stethoscope, Loader2, CalendarCheck } from "lucide-react";

import { getDoctorById, getDoctorTimeSlots, createAppointment } from "@/lib/api";

export default function DoctorDetailsPage() {
    const { id } = useParams();
    const router = useRouter();

    const [doctor, setDoctor] = useState(null);
    const [date, setDate] = useState("");
    const [slots, setSlots] = useState([]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [reason, setReason] = useState("");

    const [loading, setLoading] = useState(true);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const [booking, setBooking] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        async function fetchDoctor() {
            try {
                setLoading(true);
                const data = await getDoctorById(id);
                setDoctor(data.doctor || data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        if (id) fetchDoctor();
    }, [id]);

    async function handleDateChange(value) {
        setDate(value);
        setSelectedSlot(null);
        setSlots([]);
        setError("");
        setSuccess("");

        if (!value) return;

        try {
            setSlotsLoading(true);

            const data = await getDoctorTimeSlots(id, value);

            setSlots(data.slots || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setSlotsLoading(false);
        }
    }

    async function handleBooking(e) {
        e.preventDefault();

        if (!selectedSlot) {
            setError("Please select an appointment time.");
            return;
        }

        try {
            setBooking(true);
            setError("");
            setSuccess("");

            await createAppointment({
                doctor: id,
                date,
                startTime: selectedSlot.startTime,
                endTime: selectedSlot.endTime,
                reason
            });

            setSuccess("Appointment booked successfully!");

            setSelectedSlot(null);
            setReason("");

            await handleDateChange(date);

        } catch (err) {
            setError(err.message);
        } finally {
            setBooking(false);
        }
    }

    if (loading) {
        return (

        <div className="flex min-h-screen w-full flex-col items-center justify-center gap-4 bg-white">
            <Loader2
                size={42}
                strokeWidth={2.5}
                className="animate-spin text-[#087F8C]"
            />
            <p className="text-sm font-medium text-slate-500">
                Loading doctor profile...
            </p>
        </div>
        
        );
    }

    if (!doctor) {
        return (
            <>
                <div className="flex h-screen w-screen flex-col items-center justify-center gap-4 bg-white">
                    <h1 className="text-4xl font-bold text-[#087F8C]">
                        404 - Page Not Found
                    </h1>
                    <h6>
                        <Link href="/#search" className="text-sm font-medium text-[#087F8C] hover:underline">
                            Back to doctors
                        </Link>
                    </h6>
                </div>
            </>
        );
    }

    const doctorUser = doctor.user || {};

    return (
        <>
            <main className="min-h-screen bg-[#F8FAFC] px-4 py-10">
                <div className="mx-auto max-w-6xl">

                    <Link
                        href="/"
                        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#087F8C]"
                    >
                        <ArrowLeft size={18} />
                        Back to doctors
                    </Link>

                    {/* Doctor Information */}
                    <section className="mb-8 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#D9F3ED] text-[#087F8C]">
                                <Stethoscope size={36} />
                            </div>

                            <div>
                                <h1 className="text-2xl font-bold text-[#172B4D]">
                                    Dr. {doctorUser.name || "Doctor"}
                                </h1>

                                <p className="mt-2 flex items-center gap-2 text-[#087F8C]">
                                    <Stethoscope size={17} />
                                    {doctor.specialty}
                                </p>

                                <p className="mt-2 text-sm text-gray-500">
                                    {doctorUser.email}
                                </p>
                            </div>
                        </div>

                        <div className="mt-6 border-t border-gray-100 pt-6">
                            <h2 className="mb-2 font-semibold text-[#172B4D]">
                                About the Doctor
                            </h2>
                            <p className="text-sm leading-7 text-gray-600">
                                {doctor.bio || "No biography available."}
                            </p>
                        </div>

                        <div className="mt-5 flex flex-wrap gap-5 text-sm text-gray-600">
                            <p className="flex items-center gap-2">
                                <CalendarDays className="text-[#087F8C]" size={18} />

                                Working days: {
                                    doctor.workingDays?.length
                                        ? doctor.workingDays
                                            .map(day => ({
                                                1: "Monday",
                                                2: "Tuesday",
                                                3: "Wednesday",
                                                4: "Thursday",
                                                5: "Friday",
                                                6: "Saturday",
                                                7: "Sunday"
                                            }[day]))
                                            .join(", ")
                                        : "Not specified"
                                }
                            </p>

                            <p className="flex items-center gap-2">
                                <Clock className="text-[#087F8C]" size={18} />
                                {doctor.startTime} - {doctor.endTime}
                            </p>
                        </div>
                    </section>

                    {/* Booking Section */}
                    <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm md:p-8">
                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-[#172B4D]">
                                Book an Appointment
                            </h2>
                            <p className="mt-2 text-sm text-gray-500">
                                Select a date and choose an available time slot.
                            </p>
                        </div>

                        {error && (
                            <div className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="mb-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                {success}
                            </div>
                        )}

                        <div className="mb-7 max-w-sm">
                            <label className="mb-2 block text-sm font-medium text-[#172B4D]">
                                Select Appointment Date
                            </label>

                            <input
                                type="date"
                                value={date}
                                min={new Date().toLocaleDateString("en-CA", {
                                    timeZone: "Asia/Beirut"
                                })}
                                onChange={(e) => handleDateChange(e.target.value)}
                                className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C] text-sm text-[#172B4D] placeholder:text-gray-400"
                            />
                        </div>

                        {date && (
                            <div className="mb-7">
                                <h3 className="mb-4 font-semibold text-[#172B4D]">
                                    Available Time Slots
                                </h3>

                                {slotsLoading ? (
                                    <Loader2 className="animate-spin text-[#087F8C]" />
                                ) : slots.length === 0 ? (
                                    <p className="text-sm text-gray-500">
                                        No available slots for this date.
                                    </p>
                                ) : (
                                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                                        {slots.map((slot, index) => (
                                            <button
                                                key={`${slot.startTime}-${index}`}
                                                type="button"
                                                disabled={slot.available === false}
                                                onClick={() => setSelectedSlot(slot)}
                                                className={`rounded-xl border px-4 py-3 text-sm font-medium transition ${slot.available === false
                                                    ? "cursor-not-allowed border-gray-100 bg-gray-100 text-gray-400"
                                                    : selectedSlot?.startTime === slot.startTime
                                                        ? "border-[#087F8C] bg-[#087F8C] text-white"
                                                        : "border-gray-200 text-[#172B4D] hover:border-[#087F8C] hover:bg-[#D9F3ED]"
                                                    }`}
                                            >
                                                {slot.startTime} - {slot.endTime}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <form onSubmit={handleBooking} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-[#172B4D]">
                                    Reason for Appointment
                                </label>

                                <textarea
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    placeholder="Briefly describe the reason for your visit..."
                                    rows={3}
                                    required
                                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#087F8C] text-sm text-[#172B4D] placeholder:text-gray-400"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={!date || !selectedSlot || booking}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#087F8C] px-6 py-3 font-semibold text-white transition hover:bg-[#066b76] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                            >
                                {booking ? (
                                    <Loader2 size={18} className="animate-spin" />
                                ) : (
                                    <CalendarCheck size={18} />
                                )}
                                {booking ? "Booking..." : "Confirm Appointment"}
                            </button>
                        </form>
                    </section>
                </div>
            </main>
        </>
    );
}
